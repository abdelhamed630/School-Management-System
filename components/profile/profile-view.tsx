"use client"

import {
  Mail,
  Phone,
  MapPin,
  Shield,
  Camera,
  Save,
  KeyRound,
  Monitor,
  Smartphone,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const sessions = [
  { device: "MacBook Pro", browser: "Chrome 121", location: "New York, US", lastActive: "Active now", icon: Monitor, current: true },
  { device: "iPhone 15", browser: "Safari 17", location: "New York, US", lastActive: "2 hours ago", icon: Smartphone, current: false },
  { device: "Windows Desktop", browser: "Firefox 122", location: "Boston, US", lastActive: "3 days ago", icon: Monitor, current: false },
]

export function ProfileView() {
  return (
    <Tabs defaultValue="info">
      <TabsList>
        <TabsTrigger value="info">Personal Info</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
        <TabsTrigger value="sessions">Sessions</TabsTrigger>
      </TabsList>

      <TabsContent value="info" className="mt-4 space-y-6">
        {/* Avatar Section */}
        <Card>
          <CardContent className="flex items-center gap-6 p-6">
            <div className="relative">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-bold">
                  JD
                </AvatarFallback>
              </Avatar>
              <button className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-card bg-primary text-primary-foreground">
                <Camera className="h-3.5 w-3.5" />
              </button>
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">John Davis</h2>
              <p className="text-sm text-muted-foreground">Administrator</p>
              <div className="mt-2 flex items-center gap-2">
                <Badge className="bg-primary/10 text-primary border-primary/20">Admin</Badge>
                <Badge variant="outline" className="bg-success/10 text-success border-success/20">Verified</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Information */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Personal Information</CardTitle>
            <CardDescription>Update your personal details here.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>First Name</Label>
                <Input defaultValue="John" />
              </div>
              <div className="space-y-2">
                <Label>Last Name</Label>
                <Input defaultValue="Davis" />
              </div>
              <div className="space-y-2">
                <Label>Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input defaultValue="admin@educore.com" className="pl-9" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input defaultValue="(555) 000-1234" className="pl-9" />
                </div>
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label>Address</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input defaultValue="123 Education Lane, New York, NY 10001" className="pl-9" />
                </div>
              </div>
            </div>
            <div className="flex justify-end pt-2">
              <Button className="gap-1.5">
                <Save className="h-4 w-4" />
                Save Changes
              </Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="security" className="mt-4 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Change Password</CardTitle>
            <CardDescription>Ensure your account is using a long, random password to stay secure.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2 max-w-md">
              <Label>Current Password</Label>
              <Input type="password" placeholder="Enter current password" />
            </div>
            <div className="space-y-2 max-w-md">
              <Label>New Password</Label>
              <Input type="password" placeholder="Enter new password" />
            </div>
            <div className="space-y-2 max-w-md">
              <Label>Confirm New Password</Label>
              <Input type="password" placeholder="Confirm new password" />
            </div>
            <Button className="gap-1.5">
              <KeyRound className="h-4 w-4" />
              Update Password
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Two-Factor Authentication</CardTitle>
            <CardDescription>Add an additional layer of security to your account.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between rounded-lg border border-border p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Authenticator App</p>
                  <p className="text-xs text-muted-foreground">Use an authentication app to generate codes</p>
                </div>
              </div>
              <Button variant="outline" size="sm">Enable</Button>
            </div>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="sessions" className="mt-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Active Sessions</CardTitle>
            <CardDescription>Manage your active sessions across devices.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {sessions.map((session, idx) => (
              <div key={idx} className="flex items-center justify-between rounded-lg border border-border p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                    <session.icon className="h-5 w-5 text-foreground" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground">{session.device}</p>
                      {session.current && (
                        <Badge variant="outline" className="bg-success/10 text-success border-success/20 text-xs">
                          Current
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {session.browser} - {session.location} - {session.lastActive}
                    </p>
                  </div>
                </div>
                {!session.current && (
                  <Button variant="outline" size="sm" className="text-destructive">
                    Revoke
                  </Button>
                )}
              </div>
            ))}
            <Separator />
            <Button variant="outline" size="sm" className="text-destructive">
              Revoke All Other Sessions
            </Button>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
