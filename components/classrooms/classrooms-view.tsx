"use client"

import { useState } from "react"
import { Users, GraduationCap, School, Plus, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

const classrooms = [
  { id: 1, name: "Grade 8-A", teacher: "Ms. Priya Patel", students: 32, capacity: 35, subjects: 8, year: "2025-2026" },
  { id: 2, name: "Grade 8-B", teacher: "Mr. Kevin Brown", students: 30, capacity: 35, subjects: 8, year: "2025-2026" },
  { id: 3, name: "Grade 9-A", teacher: "Ms. Laura Smith", students: 34, capacity: 36, subjects: 9, year: "2025-2026" },
  { id: 4, name: "Grade 9-B", teacher: "Ms. Laura Smith", students: 28, capacity: 36, subjects: 9, year: "2025-2026" },
  { id: 5, name: "Grade 10-A", teacher: "Dr. Robert Chen", students: 33, capacity: 36, subjects: 10, year: "2025-2026" },
  { id: 6, name: "Grade 10-B", teacher: "Mr. David Thompson", students: 31, capacity: 36, subjects: 10, year: "2025-2026" },
  { id: 7, name: "Grade 11-A", teacher: "Dr. Robert Chen", students: 29, capacity: 34, subjects: 10, year: "2025-2026" },
  { id: 8, name: "Grade 11-B", teacher: "Mr. Kevin Brown", students: 27, capacity: 34, subjects: 10, year: "2025-2026" },
  { id: 9, name: "Grade 12-A", teacher: "Mr. James Park", students: 25, capacity: 30, subjects: 8, year: "2025-2026" },
  { id: 10, name: "Grade 12-B", teacher: "Dr. Sarah Williams", students: 24, capacity: 30, subjects: 8, year: "2025-2026" },
]

const timetable = [
  { time: "8:00 - 8:45", mon: "Math", tue: "English", wed: "Physics", thu: "Chemistry", fri: "History" },
  { time: "8:50 - 9:35", mon: "English", tue: "Math", wed: "Biology", thu: "Physics", fri: "Math" },
  { time: "9:40 - 10:25", mon: "Physics", tue: "Chemistry", wed: "Math", thu: "English", fri: "Biology" },
  { time: "10:40 - 11:25", mon: "History", tue: "Biology", wed: "English", thu: "Geography", fri: "Chemistry" },
  { time: "11:30 - 12:15", mon: "Chemistry", tue: "Geography", wed: "History", thu: "Math", fri: "English" },
  { time: "1:00 - 1:45", mon: "Geography", tue: "Physics", wed: "Comp. Sci.", thu: "Biology", fri: "Physics" },
  { time: "1:50 - 2:35", mon: "Comp. Sci.", tue: "Art", wed: "Geography", thu: "Comp. Sci.", fri: "Art" },
]

const subjectColors: Record<string, string> = {
  Math: "bg-chart-1/10 text-chart-1 border-chart-1/20",
  English: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  Physics: "bg-chart-5/10 text-chart-5 border-chart-5/20",
  Chemistry: "bg-chart-3/10 text-chart-3 border-chart-3/20",
  Biology: "bg-success/10 text-success border-success/20",
  History: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  Geography: "bg-primary/10 text-primary border-primary/20",
  "Comp. Sci.": "bg-muted text-foreground border-border",
  Art: "bg-chart-3/10 text-chart-3 border-chart-3/20",
}

export function ClassroomsView() {
  const [activeTab, setActiveTab] = useState("classes")

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab}>
      <div className="flex items-center justify-between">
        <TabsList>
          <TabsTrigger value="classes">Classes</TabsTrigger>
          <TabsTrigger value="timetable">Timetable</TabsTrigger>
        </TabsList>
        <Button size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" />
          Add Class
        </Button>
      </div>

      <TabsContent value="classes" className="mt-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {classrooms.map((cls) => {
            const fillPercent = Math.round((cls.students / cls.capacity) * 100)
            return (
              <Card key={cls.id} className="group transition-shadow hover:shadow-md cursor-pointer">
                <CardContent className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <School className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-foreground">{cls.name}</h3>
                        <p className="text-xs text-muted-foreground">{cls.year}</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-xs">{cls.subjects} subjects</Badge>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <GraduationCap className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Teacher:</span>
                      <span className="font-medium text-foreground">{cls.teacher}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Students:</span>
                      <span className="font-medium text-foreground">{cls.students} / {cls.capacity}</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground">Capacity</span>
                        <span className={`font-medium ${fillPercent > 90 ? "text-destructive" : "text-foreground"}`}>
                          {fillPercent}%
                        </span>
                      </div>
                      <Progress
                        value={fillPercent}
                        className="h-1.5"
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </TabsContent>

      <TabsContent value="timetable" className="mt-4">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">
                Weekly Timetable - Grade 10-A
              </CardTitle>
              <Badge variant="secondary" className="gap-1.5">
                <Clock className="h-3 w-3" />
                Current Week
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="overflow-x-auto p-0">
            <table className="w-full min-w-[640px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Time</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Monday</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Tuesday</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Wednesday</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Thursday</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Friday</th>
                </tr>
              </thead>
              <tbody>
                {timetable.map((slot, idx) => (
                  <tr key={idx} className="border-b border-border last:border-0">
                    <td className="px-4 py-3 text-xs font-medium text-muted-foreground whitespace-nowrap">
                      {slot.time}
                    </td>
                    {[slot.mon, slot.tue, slot.wed, slot.thu, slot.fri].map((sub, i) => (
                      <td key={i} className="px-4 py-2">
                        <div className={`inline-flex rounded-md border px-3 py-1.5 text-xs font-medium ${subjectColors[sub] || "bg-muted text-foreground border-border"}`}>
                          {sub}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
