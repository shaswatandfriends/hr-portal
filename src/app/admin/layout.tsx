
"use client";

import * as React from "react";
import { usePathname, useRouter } from "next/navigation";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Loader2, Home, Shield, CreditCard, Settings } from "lucide-react";
import { SidebarProvider, Sidebar, SidebarHeader, SidebarContent, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarInset, SidebarFooter, SidebarTrigger } from "@/components/ui/sidebar";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { UserNav } from "@/components/user-nav";
import { AnimatedThemeToggle } from "@/components/animated-theme-toggle";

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
  const [loading, setLoading] = React.useState(true);
  const [isAuthorized, setIsAuthorized] = React.useState(false);

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (!currentUser) {
        if (pathname !== '/admin/login') {
          router.push("/admin/login");
        } else {
          setLoading(false);
        }
        return;
      }

      // THIS IS A TEMPORARY, INSECURE check for development.
      // In a production app, use Firebase custom claims to verify admin role.
      const isTemporaryAdmin = currentUser.email === 'admin@hrjobs.com';

      if (isTemporaryAdmin) {
        setIsAuthorized(true);
        if (pathname === '/admin/login') {
          router.push('/admin/dashboard');
        }
      } else {
        setIsAuthorized(false);
        // If not an admin, sign them out from the admin context and redirect.
        await auth.signOut();
        router.push("/admin/login?error=unauthorized");
      }
      
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router, pathname]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  // If on the login page, render children directly without the layout.
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  // If authorized, show the admin layout. Otherwise, they will be redirected.
  if (isAuthorized) {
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

  // Fallback for unauthorized users while redirecting
  return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
  )
}
