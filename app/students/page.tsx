"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { StudentsTable } from "@/components/students/students-table"

export default function StudentsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Students
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage all student records, enrollments, and academic information.
          </p>
        </div>
        <StudentsTable />
      </div>
    </DashboardLayout>
  )
}
