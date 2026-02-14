"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { ProfileView } from "@/components/profile/profile-view"

export default function ProfilePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Profile
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage your personal information and account settings.
          </p>
        </div>
        <ProfileView />
      </div>
    </DashboardLayout>
  )
}
