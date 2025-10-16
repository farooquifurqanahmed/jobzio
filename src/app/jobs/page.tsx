'use client';

import React, { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { JobCard } from '@/components/job-card';
import { allJobs } from '@/lib/placeholder-data';
import { Search } from 'lucide-react';
import type { Job } from '@/lib/types';

export default function JobsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [jobType, setJobType] = useState('all');
  const [location, setLocation] = useState('all');

  const locations = useMemo(() => ['all', ...Array.from(new Set(allJobs.map(j => j.location)))], []);
  const jobTypes = ['all', 'Full-time', 'Part-time', 'Contract'];

  const filteredJobs = useMemo(() => {
    return allJobs.filter((job) => {
      const matchesSearchTerm =
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.requirements.some(r => r.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesJobType = jobType === 'all' || job.type === jobType;
      
      const matchesLocation = location === 'all' || job.location === location;

      return matchesSearchTerm && matchesJobType && matchesLocation;
    });
  }, [searchTerm, jobType, location]);

  return (
    <div className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Find Your Next Opportunity</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Browse through thousands of jobs from top companies and find the perfect role for you.
          </p>
        </header>

        <div className="bg-card p-4 rounded-lg shadow-md mb-8 sticky top-16 z-40">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            <div className="relative md:col-span-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by title, company, or keyword..."
                className="w-full pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={jobType} onValueChange={setJobType}>
              <SelectTrigger>
                <SelectValue placeholder="Job Type" />
              </SelectTrigger>
              <SelectContent>
                {jobTypes.map(type => (
                  <SelectItem key={type} value={type}>{type === 'all' ? 'All Job Types' : type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger>
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map(loc => (
                  <SelectItem key={loc} value={loc}>{loc === 'all' ? 'All Locations' : loc}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))
          ) : (
            <div className="md:col-span-2 lg:col-span-3 text-center py-16">
              <p className="text-lg text-muted-foreground">No jobs found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
