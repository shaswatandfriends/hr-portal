
"use client";

import * as React from "react";
import { useRouter }from "next/navigation";
import { onAuthStateChanged, User, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Loader2, Home, Shield, CreditCard, Settings } from "lucide-react";
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarFooter, SidebarTrigger } from "@/components/ui/sidebar";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { UserNav } from "@/components/user-nav";
import { AnimatedThemeToggle } from "@/components/animated-theme-toggle";
import { usePathname } from 'next/navigation';
import { useToast } from "@/hooks/use-toast";


const AdminNav = () => {
    const pathname = usePathname();
    return (
      <>
        <SidebarHeader>
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <Shield className="h-6 w-6" />
            </Button>
            <h1 className="text-xl font-semibold">Admin Panel</h1>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === '/admin/dashboard'}
                tooltip="Dashboard"
              >
                <Link href="/admin/dashboard">
                  <Home />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={pathname === '/admin/pricing'}
                tooltip="Pricing"
              >
                <Link href="/admin/pricing">
                  <CreditCard />
                  <span>Pricing</span>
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
                  isActive={pathname.startsWith('/admin/settings')}
                  tooltip="Settings"
                >
                  <Link href="/admin/settings">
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

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();
  const [authStatus, setAuthStatus] = React.useState<'loading' | 'unauthorized' | 'authorized'>('loading');

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        if (user.email === 'admin@hrjobs.com') {
          setAuthStatus('authorized');
          // We only need to redirect if the user is authorized and on the login page.
          if(pathname === '/admin/login') {
            router.push('/admin/dashboard');
          }
        } else {
          // If another user is logged in, sign them out and block access.
          signOut(auth);
          setAuthStatus('unauthorized');
           toast({
            variant: "destructive",
            title: "Access Denied",
            description: "You are not authorized to access the admin panel.",
           });
           router.push('/admin/login?error=unauthorized');
        }
      } else {
        setAuthStatus('unauthorized');
        // If the user is not logged in, they should be on the login page.
        // If they try to access any other admin page, redirect them.
        if (pathname !== '/admin/login') {
          router.push('/admin/login');
        }
      }
    });

    return () => unsubscribe();
  }, [router, pathname, toast]);

  // If on the login page, render children directly without the layout,
  // unless the user is already authorized.
  if (pathname === '/admin/login') {
    if (authStatus === 'authorized') {
      return (
        <div className="flex h-screen w-full items-center justify-center bg-background">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <p className="ml-4">Redirecting to dashboard...</p>
        </div>
      );
    }
    return <>{children}</>;
  }
  
  if (authStatus === 'loading') {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (authStatus === 'unauthorized') {
     return (
        <div className="flex h-screen w-full items-center justify-center bg-background">
             <div className="text-center">
                <p className="mb-2">Unauthorized. Redirecting to login...</p>
                <Loader2 className="h-8 w-8 mx-auto animate-spin text-primary" />
            </div>
        </div>
    );
  }

  // If authorized and not on the login page, show the admin layout.
  return (
        <SidebarProvider>
        <Sidebar>
            <AdminNav />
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
