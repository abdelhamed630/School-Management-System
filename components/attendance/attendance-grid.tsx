"use client"

import { useState } from "react"
import {
  CalendarDays,
  Download,
  Check,
  X,
  Clock,
  AlertCircle,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

type Status = "present" | "absent" | "late" | "excused"

interface StudentAttendance {
  id: string
  name: string
  initials: string
  status: Status
}

const initialStudents: StudentAttendance[] = [
  { id: "1", name: "Sarah Johnson", initials: "SJ", status: "present" },
  { id: "2", name: "James Wilson", initials: "JW", status: "present" },
  { id: "3", name: "Emma Davis", initials: "ED", status: "absent" },
  { id: "4", name: "Michael Brown", initials: "MB", status: "present" },
  { id: "5", name: "Olivia Martinez", initials: "OM", status: "late" },
  { id: "6", name: "William Taylor", initials: "WT", status: "present" },
  { id: "7", name: "Sophia Anderson", initials: "SA", status: "present" },
  { id: "8", name: "Daniel Thomas", initials: "DT", status: "excused" },
  { id: "9", name: "Ava Jackson", initials: "AJ", status: "present" },
  { id: "10", name: "Ethan White", initials: "EW", status: "present" },
  { id: "11", name: "Isabella Garcia", initials: "IG", status: "present" },
  { id: "12", name: "Liam Harris", initials: "LH", status: "absent" },
  { id: "13", name: "Mia Clark", initials: "MC", status: "present" },
  { id: "14", name: "Noah Lewis", initials: "NL", status: "present" },
  { id: "15", name: "Charlotte Robinson", initials: "CR", status: "late" },
]

const statusConfig: Record<
  Status,
  { label: string; icon: typeof Check; bgClass: string; textClass: string; activeBg: string }
> = {
  present: { label: "P", icon: Check, bgClass: "bg-success/10", textClass: "text-success", activeBg: "bg-success text-success-foreground" },
  absent: { label: "A", icon: X, bgClass: "bg-destructive/10", textClass: "text-destructive", activeBg: "bg-destructive text-destructive-foreground" },
  late: { label: "L", icon: Clock, bgClass: "bg-warning/10", textClass: "text-warning", activeBg: "bg-warning text-warning-foreground" },
  excused: { label: "E", icon: AlertCircle, bgClass: "bg-primary/10", textClass: "text-primary", activeBg: "bg-primary text-primary-foreground" },
}

export function AttendanceGrid() {
  const [students, setStudents] = useState(initialStudents)
  const [selectedClass, setSelectedClass] = useState("10a")

  const setStatus = (id: string, status: Status) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status } : s))
    )
  }

  const counts = students.reduce(
    (acc, s) => {
      acc[s.status]++
      return acc
    },
    { present: 0, absent: 0, late: 0, excused: 0 } as Record<Status, number>
  )

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Select class" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10a">Grade 10-A</SelectItem>
              <SelectItem value="10b">Grade 10-B</SelectItem>
              <SelectItem value="9a">Grade 9-A</SelectItem>
              <SelectItem value="9b">Grade 9-B</SelectItem>
              <SelectItem value="11a">Grade 11-A</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2 rounded-lg border border-border px-3 py-2">
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Feb 12, 2026</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button size="sm">Save Attendance</Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {(["present", "absent", "late", "excused"] as Status[]).map((status) => {
          const config = statusConfig[status]
          return (
            <Card key={status}>
              <CardContent className="flex items-center gap-3 p-4">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", config.bgClass)}>
                  <config.icon className={cn("h-5 w-5", config.textClass)} />
                </div>
                <div>
                  <p className="text-xl font-bold text-foreground">{counts[status]}</p>
                  <p className="text-xs capitalize text-muted-foreground">{status}</p>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Attendance Grid */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold">
              Grade 10-A Attendance
            </CardTitle>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              {(Object.entries(statusConfig) as [Status, typeof statusConfig.present][]).map(
                ([key, config]) => (
                  <span key={key} className="flex items-center gap-1.5">
                    <span className={cn("h-2.5 w-2.5 rounded-full", config.activeBg)} />
                    <span className="capitalize">{key}</span>
                  </span>
                )
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {students.map((student) => (
              <div
                key={student.id}
                className="flex items-center justify-between rounded-lg border border-border px-4 py-3 transition-colors hover:bg-muted/50"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                      {student.initials}
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium text-foreground">
                    {student.name}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {(["present", "absent", "late", "excused"] as Status[]).map(
                    (status) => {
                      const config = statusConfig[status]
                      const isActive = student.status === status
                      return (
                        <button
                          key={status}
                          onClick={() => setStatus(student.id, status)}
                          className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-md text-xs font-semibold transition-all",
                            isActive
                              ? config.activeBg
                              : "bg-muted text-muted-foreground hover:bg-muted/80"
                          )}
                          aria-label={`Mark ${student.name} as ${status}`}
                        >
                          {config.label}
                        </button>
                      )
                    }
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
