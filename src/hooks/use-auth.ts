
"use client";

import * as React from "react";
import { onAuthStateChanged, User, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter, usePathname } from "next/navigation";
import { useToast } from "./use-toast";

type AuthStatus = 'loading' | 'unauthorized' | 'authorized' | 'onboarding';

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

  const [authStatus, setAuthStatus] = React.useState<AuthStatus>('loading');
  const [user, setUser] = React.useState<User | null>(null);
  
  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        // Force refresh the token to get the latest claims.
        await currentUser.getIdToken(true);
        setUser(currentUser);
        // Check for special admin case first
        if (currentUser.email === 'admin@hrjobs.com') {
          setAuthStatus('authorized');
          return;
        }

        // Check for onboarding completion using the standard photoURL marker
        if (currentUser.photoURL === 'completed') {
           setAuthStatus('authorized');
        } else {
           setAuthStatus('onboarding');
        }

      } else {
        setUser(null);
        setAuthStatus('unauthorized');
      }
    });

    return () => unsubscribe();
  }, []);

  React.useEffect(() => {
    // Only perform redirects if the auth check is complete
    if (!redirect || authStatus === 'loading') {
      return;
    }
    
    const isAuthPage = ['/login', '/signup', '/employer/login', '/employer/signup', '/verify-email', '/admin/login'].includes(pathname);
    
    if (authStatus === 'unauthorized' && !isAuthPage) {
        let redirectPath = '/login';
        if (requiredRole === 'employer') redirectPath = '/employer/login';
        if (requiredRole === 'admin') redirectPath = '/admin/login';
        router.replace(redirectPath);
    } else if (authStatus === 'authorized') {
        if (isAuthPage) {
            let redirectPath = '/dashboard';
            if (user?.email === 'admin@hrjobs.com') redirectPath = '/admin/dashboard';
            else if (pathname.startsWith('/employer')) redirectPath = '/employer/dashboard';
            router.replace(redirectPath);
        } else if (requiredRole === 'admin' && user?.email !== 'admin@hrjobs.com') {
            if (toastOnDeny) {
                toast({ variant: "destructive", title: "Access Denied", description: "You are not authorized for this page."});
            }
            signOut(auth); // Sign out non-admin trying to access admin pages
            router.replace('/admin/login');
        }
    } else if (authStatus === 'onboarding' && pathname !== '/onboarding') {
      router.replace('/onboarding');
    }

  }, [authStatus, user, pathname, redirect, requiredRole, router, toast, toastOnDeny]);

  return { authStatus, user };
}
