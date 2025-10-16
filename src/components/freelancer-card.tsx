import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Star, MessageSquare } from 'lucide-react';
import type { Freelancer } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface FreelancerCardProps {
  freelancer: Freelancer;
}

export function FreelancerCard({ freelancer }: FreelancerCardProps) {
    const avatar = PlaceHolderImages.find(p => p.id === freelancer.avatarId);

    return (
        <Card className="flex flex-col h-full text-center">
            <CardContent className="pt-6 flex-grow">
                <div className="flex justify-center mb-4">
                    {avatar && (
                         <Image
                            src={avatar.imageUrl}
                            alt={freelancer.name}
                            width={80}
                            height={80}
                            className="rounded-full border-2 border-primary"
                            data-ai-hint={avatar.imageHint}
                        />
                    )}
                </div>
                <h3 className="text-lg font-bold">{freelancer.name}</h3>
                <p className="text-sm text-muted-foreground h-10">{freelancer.tagline}</p>
                <div className="flex flex-wrap gap-2 justify-center my-4">
                    {freelancer.skills.slice(0, 3).map((skill) => (
                        <Badge key={skill} variant="secondary">{skill}</Badge>
                    ))}
                </div>
                <div className="flex justify-center items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="font-semibold">{freelancer.rating.toFixed(1)}</span>
                        <span className="text-muted-foreground">({freelancer.reviews})</span>
                    </div>
                    <span className="font-semibold">{freelancer.rate}</span>
                </div>
            </CardContent>
            <CardFooter className="flex gap-2">
                <Button asChild variant="outline" className="w-full">
                    <Link href={`/freelancers/${freelancer.id}`}>View Profile</Link>
                </Button>
                <Button asChild className="w-full">
                    <Link href="/messages">Contact</Link>
                </Button>
            </CardFooter>
        </Card>
    );
}
