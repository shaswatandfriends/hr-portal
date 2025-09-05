
"use client";

import * as React from "react";
import { onIdTokenChanged, User, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter, usePathname } from "next/navigation";
import { useToast } from "./use-toast";

type AuthStatus = 'loading' | 'unauthenticated' | 'authenticated';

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
        try {
            // Force refresh is important to get the latest claims after they are set.
            const tokenResult = await currentUser.getIdTokenResult(true); 
            const userWithRole: UserWithRole = {
              ...currentUser,
              // Default to 'candidate' if no role claim is present
              role: (tokenResult.claims.role as string) || 'candidate',
            };
            setUser(userWithRole);
            setStatus('authenticated');
        } catch (error) {
            console.error("Error getting user token:", error);
            // If token fails for any reason, treat as unauthenticated
            setUser(null);
            setStatus('unauthenticated');
        }
      } else {
        setUser(null);
        setStatus('unauthenticated');
      }
    });

    return () => unsubscribe();
  }, []);

  React.useEffect(() => {
    if (status === 'loading' || !redirect) return;

    const isAuthPage = pathname.includes('/login') || pathname.includes('/signup');
    const isAdminRoute = pathname.startsWith('/admin');
    
    if (status === 'unauthenticated' && !isAuthPage) {
        if (isAdminRoute) {
          router.replace('/admin/login');
        } else {
          router.replace('/login');
        }
    } else if (status === 'authenticated') {
      if (isAuthPage) {
        if (user?.role === 'admin') {
            router.replace('/admin/dashboard');
        } else if (user?.role === 'employer') {
            router.replace('/employer/dashboard');
        } else {
            router.replace('/dashboard');
        }
      }
      
      if (requiredRole && user?.role !== requiredRole) {
        if (toastOnDeny) {
          toast({ variant: "destructive", title: "Access Denied", description: "You are not authorized for this page."});
        }
        // Sign out to prevent loops and confusion, then redirect to a generic login
        signOut(auth).then(() => router.replace('/login'));
      }
    }
  }, [status, user, pathname, redirect, requiredRole, router, toast, toastOnDeny]);

  return { status, user };
}
