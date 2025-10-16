import Link from 'next/link';
import { Bot } from 'lucide-react';

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 1.6 3.4 1.6 3.4s-2.3.1-4.1-1.4c.1 2.3-2 6.4-7.5 8.1-5.2 1.6-9.6-3.1-9.6-3.1s2.8.7 4.4 0c-2.8-.7-4.2-2.5-4.2-5.1s1.3-4.2 3.3-4.9S2 4 2 4s5.7 6.3 12 6.3c.3-4.1 3.2-6.3 5-6.3s3 1.1 3 3.1Z"/>
    </svg>
)

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect width="4" height="12" x="2" y="9"/>
        <circle cx="4" cy="4" r="2"/>
    </svg>
)

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
        <path d="M9 18c-4.51 2-5-2-7-2"/>
    </svg>
)


export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground py-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
                <Bot className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg font-headline">Jobzio</span>
            </Link>
            <p className="text-sm">Connecting talent with opportunity.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 font-headline">For Talent</h4>
            <ul className="space-y-2">
              <li><Link href="/jobs" className="text-sm hover:text-primary">Find Jobs</Link></li>
              <li><Link href="/profile" className="text-sm hover:text-primary">Your Profile</Link></li>
              <li><Link href="/matches" className="text-sm hover:text-primary">AI Matches</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 font-headline">For Employers</h4>
            <ul className="space-y-2">
              <li><Link href="/freelancers" className="text-sm hover:text-primary">Find Talent</Link></li>
              <li><Link href="/jobs/new" className="text-sm hover:text-primary">Post a Job</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 font-headline">Company</h4>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm hover:text-primary">About Us</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary">Contact</Link></li>
              <li><Link href="#" className="text-sm hover:text-primary">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-muted-foreground/20 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm">&copy; {new Date().getFullYear()} Jobzio. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <Link href="#" aria-label="Twitter"><TwitterIcon className="h-5 w-5 hover:text-primary" /></Link>
            <Link href="#" aria-label="LinkedIn"><LinkedinIcon className="h-5 w-5 hover:text-primary" /></Link>
            <Link href="#" aria-label="GitHub"><GithubIcon className="h-5 w-5 hover:text-primary" /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
