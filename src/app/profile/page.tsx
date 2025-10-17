import Image from 'next/image';
import Link from 'next/link';
import { currentUser } from '@/lib/placeholder-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Star, Briefcase, Edit } from 'lucide-react';
import { Certifications } from '@/components/certifications';

export default function ProfilePage() {
  const freelancer = currentUser;
  const avatar = PlaceHolderImages.find(p => p.id === freelancer.avatarId);

  return (
    <div className="bg-background py-8 md:py-12">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                    <div className="flex flex-col md:flex-row items-start gap-6">
                        {avatar && (
                            <Image
                                src={avatar.imageUrl}
                                alt={freelancer.name}
                                width={120}
                                height={120}
                                className="rounded-full border-4 border-primary shadow-lg"
                                data-ai-hint={avatar.imageHint}
                            />
                        )}
                        <div className="pt-2">
                            <h1 className="text-3xl font-bold">{freelancer.name}</h1>
                            <p className="text-lg text-primary">{freelancer.tagline}</p>
                            <div className="flex items-center gap-4 text-sm mt-2 text-muted-foreground">
                                <div className="flex items-center gap-1">
                                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                    <span className="font-semibold text-foreground">{freelancer.rating.toFixed(1)}</span>
                                    <span>({freelancer.reviews} reviews)</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <MapPin className="w-4 h-4" />
                                    <span>{freelancer.location}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                     <Button asChild variant="outline">
                        <Link href="/profile/edit">
                            <Edit className="mr-2 h-4 w-4" /> Edit Profile
                        </Link>
                    </Button>
                </div>
              </CardHeader>
              <CardContent>
                <h2 className="text-2xl font-semibold mb-4 border-t pt-6">Summary</h2>
                <p className="text-muted-foreground whitespace-pre-line">{freelancer.profileSummary}</p>
              </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Work Experience</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-6">
                        {freelancer.experience.map((exp, index) => (
                            <div key={index} className="flex gap-4">
                                <Briefcase className="h-6 w-6 text-primary mt-1" />
                                <div>
                                    <h3 className="font-semibold">{exp.title}</h3>
                                    <p className="text-muted-foreground">{exp.company}</p>
                                    <p className="text-sm text-muted-foreground">{exp.duration}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Certifications isEditing={false} />

             <Card>
                <CardHeader>
                    <CardTitle>Portfolio</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {freelancer.portfolio.map((item) => {
                        const portfolioImage = PlaceHolderImages.find(p => p.id === item.imageId);
                        return (
                        <div key={item.id} className="border rounded-lg overflow-hidden">
                           {portfolioImage && <Image src={portfolioImage.imageUrl} alt={item.title} width={600} height={400} className="object-cover" data-ai-hint={portfolioImage.imageHint} />}
                            <div className="p-4">
                                <h3 className="font-semibold">{item.title}</h3>
                                <p className="text-sm text-muted-foreground">{item.description}</p>
                            </div>
                        </div>
                    )})}
                </CardContent>
            </Card>
          </div>

          <div className="md:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <h3 className="text-2xl font-semibold text-center">{freelancer.rate}</h3>
              </CardHeader>
              <CardContent>
                 <div className="pt-4 border-t">
                    <h3 className="text-xl font-semibold mb-3">Top Skills</h3>
                    <div className="flex flex-wrap gap-2">
                        {freelancer.skills.map((skill) => (
                            <Badge key={skill} variant="default" className="bg-primary/10 text-primary hover:bg-primary/20">{skill}</Badge>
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
