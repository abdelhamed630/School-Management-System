"use client"

import {
  Download,
  FileText,
  BarChart3,
  Users,
  DollarSign,
  CalendarCheck,
  ClipboardList,
} from "lucide-react"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const reports = [
  {
    title: "Student Enrollment Report",
    description: "Complete overview of student enrollment numbers by class and grade",
    icon: Users,
    type: "PDF / CSV",
    lastGenerated: "Feb 10, 2026",
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Attendance Summary",
    description: "Daily, weekly, and monthly attendance statistics for all classes",
    icon: CalendarCheck,
    type: "PDF / Excel",
    lastGenerated: "Feb 11, 2026",
    color: "bg-chart-2/10 text-chart-2",
  },
  {
    title: "Exam Results Report",
    description: "Comprehensive exam results with grade distribution and analytics",
    icon: ClipboardList,
    type: "PDF / Excel",
    lastGenerated: "Jan 30, 2026",
    color: "bg-chart-5/10 text-chart-5",
  },
  {
    title: "Financial Statement",
    description: "Revenue collection, pending fees, and financial summary",
    icon: DollarSign,
    type: "PDF / CSV",
    lastGenerated: "Feb 1, 2026",
    color: "bg-success/10 text-success",
  },
  {
    title: "Teacher Performance",
    description: "Teacher evaluations, class averages, and feedback summaries",
    icon: BarChart3,
    type: "PDF",
    lastGenerated: "Jan 25, 2026",
    color: "bg-chart-3/10 text-chart-3",
  },
  {
    title: "Custom Report",
    description: "Generate custom reports by selecting modules and date ranges",
    icon: FileText,
    type: "PDF / Excel / CSV",
    lastGenerated: "On demand",
    color: "bg-muted text-foreground",
  },
]

export default function ReportsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Reports
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Generate and download detailed reports for your school.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Select defaultValue="2025-2026">
              <SelectTrigger className="w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2025-2026">2025-2026</SelectItem>
                <SelectItem value="2024-2025">2024-2025</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reports.map((report) => (
            <Card key={report.title} className="group transition-shadow hover:shadow-md">
              <CardContent className="p-5">
                <div className="flex items-start gap-4">
                  <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${report.color}`}>
                    <report.icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <h3 className="text-sm font-semibold text-foreground leading-relaxed">
                      {report.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {report.description}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Badge variant="secondary" className="text-xs">{report.type}</Badge>
                    <p className="text-xs text-muted-foreground mt-1">
                      Last: {report.lastGenerated}
                    </p>
                  </div>
                  <Button variant="outline" size="sm" className="gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Download className="h-3.5 w-3.5" />
                    Generate
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}
