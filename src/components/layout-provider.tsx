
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
  MessageSquare,
  User,
  Settings,
  Search,
  LayoutDashboard,
  Users,
  FileText,
  DollarSign
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserNav } from './user-nav';
import { Button } from './ui/button';

export function LayoutProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  if (pathname === '/admin/login' || pathname === '/login' || pathname === '/') {
    return <>{children}</>;
  }
  
  if (pathname.startsWith('/dashboard') || pathname.startsWith('/profile') || pathname.startsWith('/messages')) {
    const isCandidateRoute = true;
  }


  const isAdminRoute = pathname.startsWith('/admin');
  const isEmployerRoute = !isAdminRoute && (pathname.startsWith('/jobs') || pathname.startsWith('/candidates') || pathname.startsWith('/settings'));
  const isCandidateRoute = pathname.startsWith('/dashboard') || pathname.startsWith('/profile') || pathname.startsWith('/messages');


  const getSidebarContent = () => {
    if (isAdminRoute) {
      return (
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname.startsWith('/admin/dashboard')} tooltip="Dashboard">
              <Link href="/admin/dashboard"><LayoutDashboard /><span>Dashboard</span></Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      );
    }

    if (isEmployerRoute) {
      return (
        <SidebarMenu>
         <SidebarMenuItem>
           <SidebarMenuButton
             asChild
             isActive={pathname.startsWith('/jobs')}
             tooltip="Jobs"
           >
             <Link href="/jobs">
               <Briefcase />
               <span>Job Postings</span>
             </Link>
           </SidebarMenuButton>
         </SidebarMenuItem>
         <SidebarMenuItem>
           <SidebarMenuButton
             asChild
             isActive={pathname.startsWith('/candidates')}
             tooltip="Candidates"
           >
             <Link href="/candidates">
               <Search />
               <span>Find Candidates</span>
             </Link>
           </SidebarMenuButton>
         </SidebarMenuItem>
         <SidebarMenuItem>
           <SidebarMenuButton
             asChild
             isActive={pathname.startsWith('/messages')}
             tooltip="Messages"
           >
             <Link href="/messages">
               <MessageSquare />
               <span>Messages</span>
             </Link>
           </SidebarMenuButton>
         </SidebarMenuItem>
       </SidebarMenu>
      );
    }
    
    // Default to candidate view
    if(isCandidateRoute) {
      return (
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
              isActive={pathname.startsWith('/profile')}
              tooltip="Profile"
            >
              <Link href="/profile">
                <User />
                <span>My Profile</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              isActive={pathname.startsWith('/messages')}
              tooltip="Messages"
            >
              <Link href="/messages">
                <MessageSquare />
                <span>Messages</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      );
    }
    return null;
  };


  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href="/" className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10">
              <Briefcase className="h-6 w-6" />
            </Button>
            <h1 className="font-headline text-xl font-semibold text-primary">HR Jobs</h1>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          {getSidebarContent()}
        </SidebarContent>
        <SidebarFooter>
          {isEmployerRoute && (
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith('/settings')}
                  tooltip="Settings"
                >
                  <Link href="/settings">
                    <Settings />
                    <span>Settings</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          )}
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 items-center justify-between border-b bg-card px-4 lg:px-6">
          <SidebarTrigger className="md:hidden" />
          <div className="flex w-full items-center justify-end gap-4">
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
