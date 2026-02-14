"use client"

import {
  Users,
  GraduationCap,
  School,
  CalendarCheck,
  DollarSign,
  TrendingUp,
  TrendingDown,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const metrics = [
  {
    label: "Total Students",
    value: "2,847",
    change: "+12.5%",
    trend: "up" as const,
    icon: Users,
    color: "bg-primary/10 text-primary",
  },
  {
    label: "Total Teachers",
    value: "184",
    change: "+3.2%",
    trend: "up" as const,
    icon: GraduationCap,
    color: "bg-chart-2/10 text-chart-2",
  },
  {
    label: "Active Classes",
    value: "96",
    change: "+2",
    trend: "up" as const,
    icon: School,
    color: "bg-chart-5/10 text-chart-5",
  },
  {
    label: "Attendance Today",
    value: "94.2%",
    change: "-1.3%",
    trend: "down" as const,
    icon: CalendarCheck,
    color: "bg-chart-3/10 text-chart-3",
  },
  {
    label: "Revenue (MTD)",
    value: "$148,250",
    change: "+8.7%",
    trend: "up" as const,
    icon: DollarSign,
    color: "bg-success/10 text-success",
  },
]

export function MetricCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {metrics.map((metric) => (
        <Card
          key={metric.label}
          className="transition-shadow hover:shadow-md"
        >
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${metric.color}`}
              >
                <metric.icon className="h-5 w-5" />
              </div>
              <div
                className={`flex items-center gap-1 text-xs font-medium ${
                  metric.trend === "up"
                    ? "text-success"
                    : "text-destructive"
                }`}
              >
                {metric.trend === "up" ? (
                  <TrendingUp className="h-3.5 w-3.5" />
                ) : (
                  <TrendingDown className="h-3.5 w-3.5" />
                )}
                {metric.change}
              </div>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-bold text-foreground">
                {metric.value}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {metric.label}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
