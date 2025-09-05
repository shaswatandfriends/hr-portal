
"use client";

import * as React from "react";
import { onIdTokenChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";

export type AuthStatus = 'loading' | 'unauthenticated' | 'authenticated';

export interface UserWithRole extends User {
  role?: 'admin' | 'employer' | 'candidate';
}

export function useAuth() {
  const [status, setStatus] = React.useState<AuthStatus>('loading');
  const [user, setUser] = React.useState<UserWithRole | null>(null);

  React.useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
            // Force refresh is important to get the latest claims.
            const tokenResult = await currentUser.getIdTokenResult(true); 
            const userWithRole: UserWithRole = {
              ...currentUser,
              // Fallback to 'candidate' if no role is explicitly set.
              role: (tokenResult.claims.role as 'admin' | 'employer' | 'candidate') || 'candidate',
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

  return { status, user };
}
