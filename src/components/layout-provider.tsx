
'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  Briefcase,
  Home,
  Settings,
  User,
  LogIn,
  CreditCard,
  Shield,
  BadgeCheck,
  Users,
  Loader2,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { UserNav } from './user-nav';
import { Button } from './ui/button';
import { AnimatedThemeToggle } from './animated-theme-toggle';
import * as React from 'react';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { auth } from '@/lib/firebase';

const JobSeekerNav = () => {
  const pathname = usePathname();
  return (
    <>
      <SidebarHeader>
        <Link href="/" className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <Briefcase className="h-6 w-6" />
          </Button>
          <h1 className="text-xl font-semibold">DNP HR network</h1>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === '/dashboard'}
              tooltip="Dashboard"
            >
              <Link href="/dashboard">
                <Home />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith('/dashboard/applications')}
              tooltip="Jobs"
            >
              <Link href="/dashboard/applications">
                <Briefcase />
                <span>My Applications</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith('/dashboard/verification')}
              tooltip="Verification"
            >
              <Link href="/dashboard/verification">
                <BadgeCheck />
                <span>Verification</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith('/dashboard/profile')}
              tooltip="Profile"
            >
              <Link href="/dashboard/profile">
                <User />
                <span>Profile</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith('/dashboard/settings')}
              tooltip="Settings"
            >
              <Link href="/dashboard/settings">
                <Settings />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}

const EmployerNav = () => {
  const pathname = usePathname();
  return (
    <>
      <SidebarHeader>
        <Link href="/employer/dashboard" className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <Briefcase className="h-6 w-6" />
          </Button>
          <h1 className="text-xl font-semibold">DNP HR network Employer</h1>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === '/employer/dashboard'}
              tooltip="Dashboard"
            >
              <Link href="/employer/dashboard">
                <Home />
                <span>Dashboard</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith('/employer/candidates')}
              tooltip="Find Candidates"
            >
              <Link href="/employer/candidates">
                <Users />
                <span>Find Candidates</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname === '/employer/pricing'}
              tooltip="Billing"
            >
              <Link href="/employer/pricing">
                <CreditCard />
                <span>Billing</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
       <SidebarFooter>
        <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith('/employer/profile')}
                tooltip="Profile"
              >
                <Link href="/employer/profile">
                  <User />
                  <span>Company Profile</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith('/employer/settings')}
                tooltip="Settings"
              >
                <Link href="/employer/settings">
                  <Settings />
                  <span>Settings</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
      </SidebarFooter>
    </>
  );
}

const PublicNav = () => {
  return (
     <header className="sticky top-0 z-50 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm lg:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <Briefcase className="h-6 w-6" />
          </Button>
          <h1 className="text-xl font-semibold">DNP HR network</h1>
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="outline" asChild className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <Link href="/employer/login">Employer Login</Link>
          </Button>
           <Button asChild className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
            <Link href="/login">Candidate Login</Link>
          </Button>
          <AnimatedThemeToggle />
        </div>
      </header>
  )
}

function AuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const isEmployer = pathname.startsWith('/employer');
    const [authStatus, setAuthStatus] = React.useState<'loading' | 'unauthenticated' | 'onboarding' | 'authenticated'>('loading');

    React.useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (!user) {
                setAuthStatus('unauthenticated');
                return;
            }

            const isProfileIncomplete = !user.photoURL;
            if (isProfileIncomplete) {
                setAuthStatus('onboarding');
            } else {
                setAuthStatus('authenticated');
            }
        });

        return () => unsubscribe();
    }, []);

    if (authStatus === 'loading') {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-background">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        );
    }
    
    if (authStatus === 'unauthenticated') {
        if (typeof window !== 'undefined') {
            const loginPath = isEmployer ? '/employer/login' : '/login';
            router.push(loginPath);
        }
        return (
             <div className="flex h-screen w-full items-center justify-center bg-background">
                <p>Redirecting to login...</p>
                 <Loader2 className="h-8 w-8 ml-2 animate-spin text-primary" />
            </div>
        );
    }
    
    if (authStatus === 'onboarding' && pathname !== '/onboarding') {
        if (typeof window !== 'undefined') {
            router.push('/onboarding');
        }
        return (
             <div className="flex h-screen w-full items-center justify-center bg-background">
                <p>Redirecting to onboarding...</p>
                 <Loader2 className="h-8 w-8 ml-2 animate-spin text-primary" />
            </div>
        );
    }
    
    if (authStatus === 'authenticated' && pathname === '/onboarding') {
        if (typeof window !== 'undefined') {
            const dashboardPath = isEmployer ? '/employer/dashboard' : '/dashboard';
            router.push(dashboardPath);
        }
         return (
             <div className="flex h-screen w-full items-center justify-center bg-background">
                <p>Redirecting to dashboard...</p>
                 <Loader2 className="h-8 w-8 ml-2 animate-spin text-primary" />
            </div>
        );
    }
    
    return <>{children}</>;
}


export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isEmployer = pathname.startsWith('/employer');
  const isAdmin = pathname.startsWith('/admin');

  if (['/login', '/employer/login', '/admin/login', '/signup', '/employer/signup', '/verify-email', '/onboarding'].includes(pathname)) {
    return <>{children}</>;
  }

  if (pathname === '/') {
    return (
      <div>
        <PublicNav />
        <main>{children}</main>
      </div>
    )
  }

  // Admin layout is now handled by src/app/admin/layout.tsx
  if (isAdmin) {
    return <>{children}</>
  }

  return (
    <AuthGuard>
        <SidebarProvider>
        <Sidebar>
            {isEmployer ? <EmployerNav /> : <JobSeekerNav />}
        </Sidebar>
        <SidebarInset>
            <header className="flex h-16 items-center justify-between border-b bg-card px-4 lg:px-6">
            <SidebarTrigger className="md:hidden" />
            <div className="flex w-full items-center justify-end gap-4">
                <AnimatedThemeToggle />
                <UserNav />
            </div>
            </header>
            <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            {children}
            </main>
        </SidebarInset>
        </SidebarProvider>
    </AuthGuard>
  );
}
