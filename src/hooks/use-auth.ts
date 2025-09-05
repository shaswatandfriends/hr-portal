
"use client";

import * as React from "react";
import { onIdTokenChanged, User, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter, usePathname } from "next/navigation";
import { useToast } from "./use-toast";

type AuthStatus = 'loading' | 'unauthenticated' | 'authorized' | 'onboarding';

interface UserWithRole extends User {
  role?: string;
}

interface UseAuthOptions {
  redirect?: boolean;
  requiredRole?: 'admin' | 'employer' | 'candidate';
  toastOnDeny?: boolean;
}

export function useAuth(options: UseAuthOptions = {}) {
  const { redirect = false, requiredRole, toastOnDeny = false } = options;
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();

  const [status, setStatus] = React.useState<AuthStatus>('loading');
  const [user, setUser] = React.useState<UserWithRole | null>(null);

  React.useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, async (currentUser) => {
      if (currentUser) {
        const tokenResult = await currentUser.getIdTokenResult(true); // Force refresh for latest claims
        const userRole = tokenResult.claims.role as string || 'candidate';
        
        const userWithRole: UserWithRole = {
          ...currentUser,
          role: userRole,
        };
        
        setUser(userWithRole);

        if (userWithRole.photoURL === 'completed' || userRole === 'admin') {
           setStatus('authorized');
        } else {
           setStatus('onboarding');
        }
      } else {
        setUser(null);
        setStatus('unauthenticated');
      }
    });

    return () => unsubscribe();
  }, []);

  React.useEffect(() => {
    if (!redirect || status === 'loading') {
      return;
    }
    
    const isAuthPage = ['/login', '/signup', '/employer/login', '/employer/signup', '/verify-email', '/admin/login'].includes(pathname);
    
    if (status === 'unauthenticated' && !isAuthPage) {
        let redirectPath = '/login';
        if (pathname.startsWith('/employer')) redirectPath = '/employer/login';
        if (pathname.startsWith('/admin')) redirectPath = '/admin/login';
        router.replace(redirectPath);
    } else if (status === 'authorized' && user) {
        if (isAuthPage) {
            let redirectPath = '/dashboard'; // Default for candidate
            if (user.role === 'admin') redirectPath = '/admin/dashboard';
            else if (user.role === 'employer') redirectPath = '/employer/dashboard';
            router.replace(redirectPath);
        } else if (requiredRole && user.role !== requiredRole) {
            if (toastOnDeny) {
                toast({ variant: "destructive", title: "Access Denied", description: "You are not authorized for this page."});
            }
            
            // Redirect to the user's correct dashboard
            let homePath = '/';
            if (user.role === 'admin') homePath = '/admin/dashboard';
            else if(user.role === 'employer') homePath = '/employer/dashboard';
            else if(user.role === 'candidate') homePath = '/dashboard';

            router.replace(homePath);
        }
    } else if (status === 'onboarding' && pathname !== '/onboarding') {
      router.replace('/onboarding');
    }

  }, [status, user, pathname, redirect, requiredRole, router, toast, toastOnDeny]);

  return { status, user };
}
