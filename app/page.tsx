"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { MetricCards } from "@/components/dashboard/metric-cards"
import { AttendanceChart } from "@/components/dashboard/attendance-chart"
import { ExamPerformanceChart } from "@/components/dashboard/exam-performance-chart"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { UpcomingEvents } from "@/components/dashboard/upcoming-events"

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground text-balance">
            Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Welcome back, John. Here is what is happening at your school today.
          </p>
        </div>

        <MetricCards />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <AttendanceChart />
          <ExamPerformanceChart />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RevenueChart />
          </div>
          <div className="space-y-6">
            <RecentActivity />
            <UpcomingEvents />
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
