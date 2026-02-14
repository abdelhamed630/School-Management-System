"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { ClassroomsView } from "@/components/classrooms/classrooms-view"

export default function ClassroomsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Classrooms
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Manage classes, academic years, and timetable scheduling.
          </p>
        </div>
        <ClassroomsView />
      </div>
    </DashboardLayout>
  )
}
