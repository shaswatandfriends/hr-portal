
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
  DollarSign,
  ShieldCheck,
  Building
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

  const isAdminRoute = pathname.startsWith('/admin');
  const isEmployerRoute = !isAdminRoute && (pathname.startsWith('/jobs') || pathname.startsWith('/candidates') || pathname.startsWith('/settings') || pathname.startsWith('/messages'));
  const isCandidateRoute = pathname.startsWith('/dashboard') || pathname.startsWith('/profile');


  const getSidebarContent = () => {
    if (isAdminRoute) {
      return (
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname.startsWith('/admin/dashboard')} tooltip="Dashboard">
              <Link href="/admin/dashboard"><LayoutDashboard /><span>Dashboard</span></Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname.startsWith('/admin/jobs')} tooltip="Job Management">
              <Link href="#"><Briefcase /><span>Job Management</span></Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname.startsWith('/admin/users')} tooltip="User Management">
              <Link href="#"><Users /><span>User Management</span></Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={pathname.startsWith('/admin/revenue')} tooltip="Revenue">
              <Link href="#"><DollarSign /><span>Revenue</span></Link>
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
              isActive={pathname.startsWith('/applications')}
              tooltip="Applications"
            >
              <Link href="#">
                <FileText />
                <span>My Applications</span>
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
            <h1 className="text-xl font-semibold text-sidebar-foreground">HR Jobs</h1>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          {getSidebarContent()}
        </SidebarContent>
        <SidebarFooter>
          {isEmployerRoute ? (
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith('/settings')}
                  tooltip="Company Settings"
                >
                  <Link href="/settings">
                    <Building />
                    <span>Company Settings</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          ) : (
            <div className="p-4 m-2 rounded-lg bg-sidebar-accent text-sidebar-accent-foreground text-center">
                <ShieldCheck className="mx-auto h-8 w-8 mb-2 text-green-500"/>
                <p className="text-sm font-semibold">You're a Verified User</p>
                <p className="text-xs text-muted-foreground mt-1">Your profile stands out to top employers.</p>
            </div>
          )
          }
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
