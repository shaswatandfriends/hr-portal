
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
  CreditCard,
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
import { onAuthStateChanged } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { Logo } from './logo';
import { doc, onSnapshot } from 'firebase/firestore';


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

function AuthGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const [authStatus, setAuthStatus] = React.useState<'loading' | 'unauthenticated' | 'onboarding' | 'authenticated'>('loading');

    React.useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                if (user.photoURL === 'completed') {
                    setAuthStatus('authenticated');
                } else {
                    setAuthStatus('onboarding');
                }
            } else {
                setAuthStatus('unauthenticated');
            }
        });
        return () => unsubscribe();
    }, []);

    React.useEffect(() => {
        if (authStatus === 'loading') {
            return;
        }
        
        const isAuthPage = ['/login', '/signup', '/employer/login', '/employer/signup', '/verify-email'].includes(pathname);
        const isEmployerRoute = pathname.startsWith('/employer');

        if (authStatus === 'unauthenticated' && !isAuthPage) {
            router.replace(isEmployerRoute ? '/employer/login' : '/login');
        } else if (authStatus === 'onboarding' && pathname !== '/onboarding') {
            router.replace('/onboarding');
        } else if (authStatus === 'authenticated' && (isAuthPage || pathname === '/onboarding')) {
            router.replace(isEmployerRoute ? '/employer/dashboard' : '/dashboard');
        }
    }, [authStatus, pathname, router]);

    if (authStatus === 'authenticated') {
        return <>{children}</>;
    }

    return (
        <div className="flex h-screen w-full items-center justify-center bg-background">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
    );
}

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [logoUrl, setLogoUrl] = React.useState<string | null>(null);

  React.useEffect(() => {
    const unsub = onSnapshot(doc(db, "config", "branding"), (doc) => {
      if (doc.exists()) {
        setLogoUrl(doc.data().logoUrl);
      }
    });
    return () => unsub();
  }, []);

  const isEmployer = pathname.startsWith('/employer');
  const isAdmin = pathname.startsWith('/admin');

  const noLayoutPages = ['/login', '/employer/login', '/admin/login', '/signup', '/employer/signup', '/verify-email', '/onboarding', '/'];
  if (noLayoutPages.includes(pathname)) {
    return <>{children}</>;
  }

  if (isAdmin) {
    return <>{children}</>
  }

  return (
    <AuthGuard>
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
    </AuthGuard>
  );
}
