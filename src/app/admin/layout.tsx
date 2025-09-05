
"use client";

import * as React from "react";
import { useRouter, usePathname } from "next/navigation";
import { onAuthStateChanged, User, signOut } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { Loader2, Home, CreditCard, Settings } from "lucide-react";
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarFooter, SidebarTrigger } from "@/components/ui/sidebar";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { UserNav } from "@/components/user-nav";
import { AnimatedThemeToggle } from "@/components/animated-theme-toggle";
import { useToast } from "@/hooks/use-toast";
import { Logo } from "@/components/logo";
import { doc, onSnapshot } from "firebase/firestore";


const AdminNav = ({ logoUrl }: { logoUrl: string | null }) => {
    const pathname = usePathname();
    return (
      <>
        <SidebarHeader>
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <Logo logoUrl={logoUrl} className="h-6 w-6" />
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
  const [logoUrl, setLogoUrl] = React.useState<string | null>(null);

  React.useEffect(() => {
    const unsubLogo = onSnapshot(doc(db, "config", "branding"), (doc) => {
      if (doc.exists()) {
        setLogoUrl(doc.data().logoUrl);
      } else {
        setLogoUrl(null);
      }
    });
    
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        if (user.email === 'admin@hrjobs.com') {
          setAuthStatus('authorized');
        } else {
          signOut(auth).finally(() => {
            setAuthStatus('unauthorized');
            toast({
              variant: "destructive",
              title: "Access Denied",
              description: "You are not authorized to access the admin panel.",
            });
          });
        }
      } else {
        setAuthStatus('unauthorized');
      }
    });

    return () => {
      unsubLogo();
      unsubAuth();
    }
  }, [toast]);

  React.useEffect(() => {
    if (authStatus === 'loading') return;

    if (authStatus === 'unauthorized' && pathname !== '/admin/login') {
      router.replace('/admin/login');
    } else if (authStatus === 'authorized' && pathname === '/admin/login') {
      router.replace('/admin/dashboard');
    }
  }, [authStatus, pathname, router]);


  // If we're on the login page, just render the children without the layout
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  // While checking auth, show a global loader
  if (authStatus !== 'authorized') {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  // If authorized, render the full layout
  return (
        <SidebarProvider>
        <Sidebar>
            <AdminNav logoUrl={logoUrl} />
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
