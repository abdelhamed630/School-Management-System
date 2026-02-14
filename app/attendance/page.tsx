"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { AttendanceGrid } from "@/components/attendance/attendance-grid"

export default function AttendancePage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Attendance
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Record and track daily attendance for all classes.
          </p>
        </div>
        <AttendanceGrid />
      </div>
    </DashboardLayout>
  )
}
