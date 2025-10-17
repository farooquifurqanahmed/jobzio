
'use client';

import Link from 'next/link';
import {
  Briefcase,
  Users,
  MessageSquare,
  Bot,
  User,
  LogOut,
  Menu,
  Sparkles,
  UserPlus,
  LogIn
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { currentUser } from '@/lib/placeholder-data';
import { useAuth, useUser } from '@/firebase';
import { Skeleton } from '../ui/skeleton';


export function Header() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  
  const userAvatar = user ? PlaceHolderImages.find(p => p.id === currentUser.avatarId) : null;

  const handleLogout = async () => {
    await auth.signOut();
  };
  
  const navItems = [
    { href: '/jobs', label: 'Find Jobs', icon: Briefcase },
    { href: '/freelancers', label: 'Find Talent', icon: Users },
    { href: '/messages', label: 'Messages', icon: MessageSquare },
    { href: '/matches', label: 'AI Matches', icon: Sparkles },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Bot className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline text-lg">Jobzio</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] sm:w-[400px]">
            <nav className="flex flex-col gap-4">
              <Link href="/" className="mb-4 flex items-center space-x-2">
                <Bot className="h-6 w-6 text-primary" />
                <span className="font-bold font-headline text-lg">Jobzio</span>
              </Link>
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-2 text-lg font-medium"
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
        
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="md:hidden">
            <Link href="/" className="flex items-center space-x-2">
                <Bot className="h-6 w-6 text-primary" />
                <span className="font-bold font-headline text-lg">Jobzio</span>
              </Link>
          </div>
          <div className="flex items-center gap-2">
             {isUserLoading && <Skeleton className="h-8 w-8 rounded-full" />}
             {!isUserLoading && !user && (
                <>
                    <Button asChild variant="ghost" size="sm">
                        <Link href="/login">
                            <LogIn className="mr-2 h-4 w-4" />
                            Log In
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="sm">
                        <Link href="/signup">
                        <UserPlus className="mr-2 h-4 w-4" />
                        Sign Up
                        </Link>
                    </Button>
                </>
             )}
            {!isUserLoading && user && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                       {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={currentUser.name} data-ai-hint="person portrait" />}
                      <AvatarFallback>{user.email?.charAt(0).toUpperCase() || 'U'}</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.displayName || user.email}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {currentUser.tagline.substring(0,25)}...
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile">
                      <User className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
