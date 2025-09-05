
'use client';

import * as React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth, UserWithRole } from '@/hooks/use-auth';
import { Loader2 } from 'lucide-react';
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
  CreditCard,
  BadgeCheck,
  Users,
} from 'lucide-react';
import Link from 'next/link';
import { UserNav } from './user-nav';
import { Button } from './ui/button';
import { AnimatedThemeToggle } from './animated-theme-toggle';
import { Logo } from './logo';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';

const unprotectedRoutes = ['/', '/login', '/signup', '/employer/login', '/employer/signup', '/verify-email', '/admin/login'];

const NavContent = ({ logoUrl, isEmployer }: { logoUrl: string | null, isEmployer: boolean }) => {
  const pathname = usePathname();

  const commonHeader = (
    <SidebarHeader>
      <Link href={isEmployer ? "/employer/dashboard" : "/dashboard"} className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
          <Logo logoUrl={logoUrl} className="h-6 w-6" />
        </Button>
        <h1 className="text-xl font-semibold">{isEmployer ? "Employer" : "DNP HR network"}</h1>
      </Link>
    </SidebarHeader>
  );

  const candidateMenu = (
    <SidebarContent>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton asChild isActive={pathname === '/dashboard'} tooltip="Dashboard">
            <Link href="/dashboard"><Home /><span>Dashboard</span></Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/applications')} tooltip="Jobs">
            <Link href="/dashboard/applications"><Briefcase /><span>My Applications</span></Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild isActive={pathname.startsWith('/dashboard/verification')} tooltip="Verification">
            <Link href="/dashboard/verification"><BadgeCheck /><span>Verification</span></Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarContent>
  );

  const employerMenu = (
    <SidebarContent>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton asChild isActive={pathname === '/employer/dashboard'} tooltip="Dashboard">
            <Link href="/employer/dashboard"><Home /><span>Dashboard</span></Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild isActive={pathname.startsWith('/employer/candidates')} tooltip="Find Candidates">
            <Link href="/employer/candidates"><Users /><span>Find Candidates</span></Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild isActive={pathname === '/employer/pricing'} tooltip="Billing">
            <Link href="/employer/pricing"><CreditCard /><span>Billing</span></Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarContent>
  );

  const commonFooter = (
    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton asChild isActive={pathname.startsWith(isEmployer ? '/employer/profile' : '/dashboard/profile')} tooltip="Profile">
            <Link href={isEmployer ? '/employer/profile' : '/dashboard/profile'}>
              <User /><span>{isEmployer ? 'Company Profile' : 'Profile'}</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton asChild isActive={pathname.startsWith(isEmployer ? '/employer/settings' : '/dashboard/settings')} tooltip="Settings">
            <Link href={isEmployer ? '/employer/settings' : '/dashboard/settings'}><Settings /><span>Settings</span></Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  );

  return (
    <>
      {commonHeader}
      {isEmployer ? employerMenu : candidateMenu}
      {commonFooter}
    </>
  );
};


function getDashboardPath(user: UserWithRole | null) {
    if (!user) return '/login';
    switch (user.role) {
        case 'admin': return '/admin/dashboard';
        case 'employer': return '/employer/dashboard';
        case 'candidate': return '/dashboard';
        default: return '/login';
    }
}

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, status } = useAuth();
  const [logoUrl, setLogoUrl] = React.useState<string | null>(null);

  React.useEffect(() => {
    const unsub = onSnapshot(doc(db, "config", "branding"), (doc) => {
      if (doc.exists()) {
        setLogoUrl(doc.data().logoUrl);
      }
    });
    return () => unsub();
  }, []);

  React.useEffect(() => {
    if (status === 'loading') return;

    const isUnprotected = unprotectedRoutes.some(route => pathname.startsWith(route));
    const isAuthRoute = pathname.includes('/login') || pathname.includes('/signup');
    
    if (status === 'unauthenticated' && !isUnprotected) {
        router.replace('/login');
        return;
    }
    
    if (status === 'authenticated') {
        const dashboardPath = getDashboardPath(user);
        
        if (isAuthRoute) {
            router.replace(dashboardPath);
            return;
        }

        const isAdminRoute = pathname.startsWith('/admin');
        const isEmployerRoute = pathname.startsWith('/employer');
        const isCandidateRoute = pathname.startsWith('/dashboard') || pathname.startsWith('/onboarding');
        
        if (isAdminRoute && user?.role !== 'admin') {
            router.replace(dashboardPath);
            return;
        }
        if (isEmployerRoute && user?.role !== 'employer') {
            router.replace(dashboardPath);
            return;
        }
        if (isCandidateRoute && user?.role !== 'candidate') {
            router.replace(dashboardPath);
            return;
        }
    }

  }, [status, user, pathname, router]);

  const isUnprotected = unprotectedRoutes.some(route => pathname.startsWith(route));
  
  if (status === 'loading' && !isUnprotected) {
    return (
        <div className="flex h-screen w-full items-center justify-center bg-background">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
    );
  }

  if (isUnprotected) {
    // Render auth pages and landing page without any layout
    if (status === 'authenticated' && isUnprotected) {
        const dashboardPath = getDashboardPath(user);
        router.replace(dashboardPath);
        return (
             <div className="flex h-screen w-full items-center justify-center bg-background">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
        )
    }
    return <>{children}</>;
  }
  
  if (status === 'unauthenticated') {
      return (
           <div className="flex h-screen w-full items-center justify-center bg-background">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
      )
  }

  // At this point, user is authenticated and on a protected route
  const isAdmin = user?.role === 'admin';

  if (isAdmin) {
    // Admin layout is handled by src/app/admin/layout.tsx
    return <>{children}</>;
  }

  const isEmployer = user?.role === 'employer';

  return (
    <SidebarProvider>
    <Sidebar>
        <NavContent logoUrl={logoUrl} isEmployer={isEmployer} />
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
  );
}

