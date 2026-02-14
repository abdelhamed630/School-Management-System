"use client"

import { useState } from "react"
import {
  Plus,
  Download,
  ClipboardList,
  Calendar,
  Clock,
  AlertTriangle,
  BarChart3,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const exams = [
  { id: "EX-001", name: "Mid-Term Mathematics", subject: "Math", class: "Grade 10-A", type: "Mid-Term", date: "Feb 20, 2026", totalMarks: 100, duration: "2 hrs", status: "upcoming" },
  { id: "EX-002", name: "Mid-Term Physics", subject: "Physics", class: "Grade 10-A", type: "Mid-Term", date: "Feb 22, 2026", totalMarks: 100, duration: "2 hrs", status: "upcoming" },
  { id: "EX-003", name: "Quiz - English Lit", subject: "English", class: "Grade 9-A", type: "Quiz", date: "Feb 10, 2026", totalMarks: 50, duration: "45 min", status: "completed" },
  { id: "EX-004", name: "Final - Chemistry", subject: "Chemistry", class: "Grade 12-A", type: "Final", date: "Jan 15, 2026", totalMarks: 100, duration: "3 hrs", status: "graded" },
  { id: "EX-005", name: "Unit Test - Biology", subject: "Biology", class: "Grade 11-A", type: "Unit Test", date: "Jan 28, 2026", totalMarks: 50, duration: "1 hr", status: "graded" },
  { id: "EX-006", name: "Mid-Term History", subject: "History", class: "Grade 10-B", type: "Mid-Term", date: "Feb 24, 2026", totalMarks: 100, duration: "2 hrs", status: "upcoming" },
]

const results = [
  { student: "Sarah Johnson", marks: 92, grade: "A", percentage: "92%" },
  { student: "James Wilson", marks: 85, grade: "B+", percentage: "85%" },
  { student: "Emma Davis", marks: 96, grade: "A+", percentage: "96%" },
  { student: "Michael Brown", marks: 72, grade: "B-", percentage: "72%" },
  { student: "Olivia Martinez", marks: 88, grade: "A-", percentage: "88%" },
  { student: "William Taylor", marks: 78, grade: "B", percentage: "78%" },
  { student: "Sophia Anderson", marks: 95, grade: "A+", percentage: "95%" },
  { student: "Daniel Thomas", marks: 65, grade: "C+", percentage: "65%" },
]

const performanceData = [
  { grade: "A+", count: 5 },
  { grade: "A", count: 8 },
  { grade: "A-", count: 6 },
  { grade: "B+", count: 7 },
  { grade: "B", count: 4 },
  { grade: "B-", count: 3 },
  { grade: "C+", count: 2 },
  { grade: "C", count: 1 },
]

const statusColors: Record<string, string> = {
  upcoming: "bg-primary/10 text-primary border-primary/20",
  completed: "bg-warning/10 text-warning border-warning/20",
  graded: "bg-success/10 text-success border-success/20",
}

export function ExamsView() {
  const [createDialogOpen, setCreateDialogOpen] = useState(false)

  return (
    <Tabs defaultValue="exams">
      <div className="flex items-center justify-between">
        <TabsList>
          <TabsTrigger value="exams">Exams</TabsTrigger>
          <TabsTrigger value="results">Results</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-1.5">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5">
                <Plus className="h-4 w-4" />
                Create Exam
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Create New Exam</DialogTitle>
                <DialogDescription>Set up a new exam with details.</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-2 gap-4 py-4">
                <div className="space-y-2 col-span-2">
                  <Label>Exam Name</Label>
                  <Input placeholder="e.g., Mid-Term Mathematics" />
                </div>
                <div className="space-y-2">
                  <Label>Subject</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="math">Mathematics</SelectItem>
                      <SelectItem value="physics">Physics</SelectItem>
                      <SelectItem value="chemistry">Chemistry</SelectItem>
                      <SelectItem value="english">English</SelectItem>
                      <SelectItem value="biology">Biology</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Class</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10a">Grade 10-A</SelectItem>
                      <SelectItem value="10b">Grade 10-B</SelectItem>
                      <SelectItem value="11a">Grade 11-A</SelectItem>
                      <SelectItem value="12a">Grade 12-A</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Exam Type</Label>
                  <Select>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="quiz">Quiz</SelectItem>
                      <SelectItem value="unit">Unit Test</SelectItem>
                      <SelectItem value="midterm">Mid-Term</SelectItem>
                      <SelectItem value="final">Final</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <Label>Total Marks</Label>
                  <Input type="number" placeholder="100" />
                </div>
                <div className="space-y-2">
                  <Label>Duration</Label>
                  <Input placeholder="e.g., 2 hours" />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setCreateDialogOpen(false)}>Cancel</Button>
                <Button onClick={() => setCreateDialogOpen(false)}>Create Exam</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <TabsContent value="exams" className="mt-4">
        <Card>
          <CardContent className="p-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Exam</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead className="hidden md:table-cell">Type</TableHead>
                  <TableHead className="hidden md:table-cell">Date</TableHead>
                  <TableHead className="hidden lg:table-cell">Marks</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {exams.map((exam) => (
                  <TableRow key={exam.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                          <ClipboardList className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{exam.name}</p>
                          <p className="text-xs text-muted-foreground font-mono">{exam.id}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{exam.subject}</TableCell>
                    <TableCell><Badge variant="outline" className="font-normal">{exam.class}</Badge></TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{exam.type}</TableCell>
                    <TableCell className="hidden md:table-cell">
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" />
                        {exam.date}
                      </div>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">{exam.totalMarks}</span>
                        <span>/ {exam.duration}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`capitalize ${statusColors[exam.status]}`}>
                        {exam.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="results" className="mt-4">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold">Final - Chemistry (Grade 12-A)</CardTitle>
                <CardDescription>Jan 15, 2026 - Total Marks: 100</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="gap-1.5">
                  <AlertTriangle className="h-3 w-3" />
                  0 Missing
                </Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Student</TableHead>
                  <TableHead>Marks</TableHead>
                  <TableHead>Percentage</TableHead>
                  <TableHead>Grade</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {results.map((r) => (
                  <TableRow key={r.student}>
                    <TableCell className="text-sm font-medium text-foreground">{r.student}</TableCell>
                    <TableCell className="text-sm text-foreground font-semibold">{r.marks}/100</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{r.percentage}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`font-semibold ${
                        r.grade.startsWith("A") ? "bg-success/10 text-success border-success/20"
                        : r.grade.startsWith("B") ? "bg-primary/10 text-primary border-primary/20"
                        : "bg-warning/10 text-warning border-warning/20"
                      }`}>
                        {r.grade}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>

      <TabsContent value="performance" className="mt-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Grade Distribution</CardTitle>
            <CardDescription>Performance overview for Final - Chemistry</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="grade" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                  <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px", color: "hsl(var(--foreground))" }} />
                  <Bar dataKey="count" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} name="Students" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
