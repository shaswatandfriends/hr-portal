
"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { usePathname } from "next/navigation"
import * as React from "react"
import { auth } from "@/lib/firebase"
import { useAuth } from "@/hooks/use-auth" // Using the new reliable hook

export function UserNav() {
  const pathname = usePathname();
  const { user } = useAuth(); // Using the new reliable hook

  const isEmployer = pathname.startsWith('/employer');
  const isAdmin = pathname.startsWith('/admin');

  const profileLink = isEmployer ? "/employer/profile" : "/dashboard/profile";
  const settingsLink = isAdmin ? "/admin/settings" : isEmployer ? "/employer/settings" : "/dashboard/settings";
  
  const getAvatarFallback = (name: string | null | undefined) => {
    if (!name) return "U";
    const parts = name.split(" ");
    if (parts.length > 1 && parts[0] && parts[1]) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  }

  if (!user) {
     return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-9 w-9">
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuItem asChild>
            <Link href={isEmployer ? "/employer/login" : "/login"}>Log In</Link>
          </DropdownMenuItem>
           <DropdownMenuItem asChild>
            <Link href={isEmployer ? "/employer/signup" : "/signup"}>Sign Up</Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
     )
  }

  const userName = user.displayName || (isAdmin ? "Admin" : isEmployer ? "Employer" : "Candidate");
  const userEmail = user.email || "No email provided";
  
  // Use a default pravatar for candidates if no photo exists, otherwise use a generic one.
  // The Admin settings page will upload a real photo URL.
  const userAvatar = user.photoURL || `https://i.pravatar.cc/36?u=${user.uid}`;
  const userFallback = getAvatarFallback(userName);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-9 w-9">
            <AvatarImage src={userAvatar} alt="User avatar" data-ai-hint="avatar person" />
            <AvatarFallback>{userFallback}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{userName}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {userEmail}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {!isAdmin && (
           <DropdownMenuItem asChild>
            <Link href={profileLink}>Profile</Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem asChild>
          <Link href={settingsLink}>Settings</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => auth.signOut()}>
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
