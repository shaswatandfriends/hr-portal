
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
            const tokenResult = await currentUser.getIdTokenResult(true); // Force refresh
            const userWithRole: UserWithRole = {
              ...currentUser,
              role: (tokenResult.claims.role as string) || 'candidate',
            };
            setUser(userWithRole);
            setStatus('authenticated');
        } catch (error) {
            console.error("Error getting user token:", error);
            // If token fails, treat as unauthenticated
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
        router.push('/admin/login');
      } else {
        router.push('/login');
      }
    } else if (status === 'authenticated') {
      if (isAuthPage) {
        router.push(user?.role === 'admin' ? '/admin/dashboard' : '/dashboard');
      }
      if (requiredRole && user?.role !== requiredRole) {
        if (toastOnDeny) {
          toast({ variant: "destructive", title: "Access Denied", description: "You are not authorized for this page."});
        }
        // Sign out to prevent loops and confusion
        signOut(auth);
        router.push('/login');
      }
    }
  }, [status, user, pathname, redirect, requiredRole, router, toast, toastOnDeny]);

  return { status, user };
}
