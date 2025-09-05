
"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { AnimatedThemeToggle } from "./animated-theme-toggle"
import { useTheme } from "next-themes"
import * as React from "react"
import { Eye, EyeOff } from "lucide-react"

export function SettingsPage({ userType }: { userType: 'candidate' | 'employer' }) {
  const { theme } = useTheme()
  const [showCurrentPassword, setShowCurrentPassword] = React.useState(false);
  const [showNewPassword, setShowNewPassword] = React.useState(false);

  const isCandidate = userType === 'candidate';

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight font-heading">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account settings and preferences.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account</CardTitle>
          <CardDescription>
            Manage your personal information and security settings.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" defaultValue="user@example.com" disabled />
          </div>
          <div className="space-y-2">
            <Label htmlFor="current-password">Current Password</Label>
            <div className="relative">
              <Input id="current-password" type={showCurrentPassword ? "text" : "password"} />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute top-0 right-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowCurrentPassword(prev => !prev)}
              >
                {showCurrentPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
                <span className="sr-only">{showCurrentPassword ? 'Hide password' : 'Show password'}</span>
              </Button>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="new-password">New Password</Label>
            <div className="relative">
              <Input id="new-password" type={showNewPassword ? "text" : "password"} />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute top-0 right-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowNewPassword(prev => !prev)}
              >
                {showNewPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
                <span className="sr-only">{showNewPassword ? 'Hide password' : 'Show password'}</span>
              </Button>
            </div>
          </div>
          <Button className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">Update Password</Button>
          <Separator />
           <div className="space-y-2">
            <Label className="text-destructive">Delete Account</Label>
            <p className="text-sm text-muted-foreground">
                Permanently delete your account and all of your data. This action is irreversible.
            </p>
            <Button variant="destructive" className="transition-all duration-300 hover:shadow-lg hover:-translate-y-1">Delete Account</Button>
           </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>
            Choose what you want to be notified about.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isCandidate && (
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <h4 className="font-medium">Job Application Updates</h4>
                <p className="text-sm text-muted-foreground">Get notified when an employer views or updates your application.</p>
              </div>
              <Switch defaultChecked />
            </div>
          )}
           <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <h4 className="font-medium">New Job Alerts</h4>
              <p className="text-sm text-muted-foreground">Receive emails about new jobs that match your preferences.</p>
            </div>
            <Switch defaultChecked />
          </div>
           <div className="flex items-center justify-between rounded-lg border p-4">
            <div>
              <h4 className="font-medium">Platform News</h4>
              <p className="text-sm text-muted-foreground">Get occasional updates about new features and platform announcements.</p>
            </div>
            <Switch />
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Customize the look and feel of the application.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
           <div>
            <h4 className="font-medium">Theme</h4>
            <p className="text-sm text-muted-foreground">
              Current theme: <span className="capitalize font-semibold">{theme}</span>
            </p>
           </div>
          <AnimatedThemeToggle />
        </CardContent>
      </Card>

    </div>
  )
}
