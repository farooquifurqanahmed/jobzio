
'use client';

import React, { useState, useMemo, Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FreelancerCard } from '@/components/freelancer-card';
import { allFreelancers } from '@/lib/placeholder-data';
import { Search } from 'lucide-react';
import type { Freelancer } from '@/lib/types';

function FreelancerSearchContent() {
  const searchParams = useSearchParams();
  const initialSearchTerm = searchParams.get('q') || '';
  
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [skill, setSkill] = useState('all');
  const [location, setLocation] = useState('all');

  useEffect(() => {
    setSearchTerm(initialSearchTerm);
  }, [initialSearchTerm]);

  const allSkills = useMemo(() => ['all', ...Array.from(new Set(allFreelancers.flatMap(f => f.skills)))], []);
  const allLocations = useMemo(() => ['all', ...Array.from(new Set(allFreelancers.map(f => f.location)))], []);

  const filteredFreelancers = useMemo(() => {
    return allFreelancers.filter((freelancer) => {
      const lowerCaseSearchTerm = searchTerm.toLowerCase();
      const matchesSearchTerm =
        freelancer.name.toLowerCase().includes(lowerCaseSearchTerm) ||
        freelancer.tagline.toLowerCase().includes(lowerCaseSearchTerm) ||
        freelancer.skills.some(s => s.toLowerCase().includes(lowerCaseSearchTerm));
      
      const matchesSkill = skill === 'all' || freelancer.skills.includes(skill);
      
      const matchesLocation = location === 'all' || freelancer.location === location;

      return matchesSearchTerm && matchesSkill && matchesLocation;
    });
  }, [searchTerm, skill, location]);

  return (
    <>
      <div className="bg-card p-4 rounded-lg shadow-md mb-8 sticky top-16 z-40">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by name, tagline, or skill..."
              className="w-full pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={skill} onValueChange={setSkill}>
            <SelectTrigger>
              <SelectValue placeholder="Skill" />
            </SelectTrigger>
            <SelectContent>
              {allSkills.map(s => (
                <SelectItem key={s} value={s}>{s === 'all' ? 'All Skills' : s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={location} onValueChange={setLocation}>
            <SelectTrigger>
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              {allLocations.map(loc => (
                <SelectItem key={loc} value={loc}>{loc === 'all' ? 'All Locations' : loc}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredFreelancers.length > 0 ? (
          filteredFreelancers.map((freelancer) => (
            <FreelancerCard key={freelancer.id} freelancer={freelancer} />
          ))
        ) : (
          <div className="sm:col-span-2 lg:col-span-3 xl:col-span-4 text-center py-16">
            <p className="text-lg text-muted-foreground">No freelancers found matching your criteria.</p>
          </div>
        )}
      </div>
    </>
  );
}


export default function FreelancersPage() {
  return (
    <div className="bg-secondary">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Find Top-Tier Talent</h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Explore profiles of expert freelancers ready to bring your projects to life.
          </p>
        </header>

        <Suspense fallback={<div>Loading...</div>}>
          <FreelancerSearchContent />
        </Suspense>

      </div>
    </div>
  );
}
