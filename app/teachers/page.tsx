"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { TeachersTable } from "@/components/teachers/teachers-table"

export default function TeachersPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Teachers
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage teacher profiles, subject assignments, and class schedules.
          </p>
        </div>
        <TeachersTable />
      </div>
    </DashboardLayout>
  )
}
