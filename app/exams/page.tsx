"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { ExamsView } from "@/components/exams/exams-view"

export default function ExamsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Exams & Results
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Create exams, enter results, and track student performance.
          </p>
        </div>
        <ExamsView />
      </div>
    </DashboardLayout>
  )
}
