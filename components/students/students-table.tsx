"use client"

import { useState } from "react"
import {
  Search,
  Filter,
  Download,
  Upload,
  UserPlus,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  Eye,
  Pencil,
  Trash2,
  Mail,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const students = [
  { id: "STU-001", name: "Sarah Johnson", initials: "SJ", class: "Grade 10-A", parent: "Michael Johnson", phone: "(555) 123-4567", email: "sarah.j@email.com", status: "active", gpa: "3.8", enrolled: "Sep 2023" },
  { id: "STU-002", name: "James Wilson", initials: "JW", class: "Grade 10-B", parent: "Robert Wilson", phone: "(555) 234-5678", email: "james.w@email.com", status: "active", gpa: "3.5", enrolled: "Sep 2023" },
  { id: "STU-003", name: "Emma Davis", initials: "ED", class: "Grade 9-A", parent: "Karen Davis", phone: "(555) 345-6789", email: "emma.d@email.com", status: "active", gpa: "3.9", enrolled: "Sep 2024" },
  { id: "STU-004", name: "Michael Brown", initials: "MB", class: "Grade 11-A", parent: "Thomas Brown", phone: "(555) 456-7890", email: "michael.b@email.com", status: "inactive", gpa: "3.2", enrolled: "Sep 2022" },
  { id: "STU-005", name: "Olivia Martinez", initials: "OM", class: "Grade 9-B", parent: "Carlos Martinez", phone: "(555) 567-8901", email: "olivia.m@email.com", status: "active", gpa: "3.7", enrolled: "Sep 2024" },
  { id: "STU-006", name: "William Taylor", initials: "WT", class: "Grade 12-A", parent: "Jennifer Taylor", phone: "(555) 678-9012", email: "will.t@email.com", status: "active", gpa: "3.6", enrolled: "Sep 2021" },
  { id: "STU-007", name: "Sophia Anderson", initials: "SA", class: "Grade 8-A", parent: "David Anderson", phone: "(555) 789-0123", email: "sophia.a@email.com", status: "active", gpa: "4.0", enrolled: "Sep 2024" },
  { id: "STU-008", name: "Daniel Thomas", initials: "DT", class: "Grade 11-B", parent: "Susan Thomas", phone: "(555) 890-1234", email: "daniel.t@email.com", status: "suspended", gpa: "2.8", enrolled: "Sep 2022" },
  { id: "STU-009", name: "Ava Jackson", initials: "AJ", class: "Grade 10-A", parent: "Patricia Jackson", phone: "(555) 901-2345", email: "ava.j@email.com", status: "active", gpa: "3.4", enrolled: "Sep 2023" },
  { id: "STU-010", name: "Ethan White", initials: "EW", class: "Grade 12-B", parent: "George White", phone: "(555) 012-3456", email: "ethan.w@email.com", status: "active", gpa: "3.1", enrolled: "Sep 2021" },
]

const statusColors: Record<string, string> = {
  active: "bg-success/10 text-success border-success/20",
  inactive: "bg-muted text-muted-foreground border-border",
  suspended: "bg-destructive/10 text-destructive border-destructive/20",
}

export function StudentsTable() {
  const [search, setSearch] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedClass, setSelectedClass] = useState("all")
  const [selected, setSelected] = useState<string[]>([])
  const [addDialogOpen, setAddDialogOpen] = useState(false)
  const [formStep, setFormStep] = useState(0)

  const filtered = students.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.id.toLowerCase().includes(search.toLowerCase())
    const matchStatus = selectedStatus === "all" || s.status === selectedStatus
    const matchClass = selectedClass === "all" || s.class === selectedClass
    return matchSearch && matchStatus && matchClass
  })

  const toggleAll = () => {
    if (selected.length === filtered.length) {
      setSelected([])
    } else {
      setSelected(filtered.map((s) => s.id))
    }
  }

  const toggleOne = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )
  }

  const steps = ["Personal Info", "Parent Info", "Academic Info", "Documents"]

  return (
    <Card>
      <CardContent className="p-0">
        {/* Toolbar */}
        <div className="flex flex-col gap-4 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 items-center gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name or ID..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-[140px]">
                <Filter className="mr-2 h-4 w-4 text-muted-foreground" />
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="suspended">Suspended</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedClass} onValueChange={setSelectedClass}>
              <SelectTrigger className="w-[150px] hidden md:flex">
                <SelectValue placeholder="Class" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Classes</SelectItem>
                <SelectItem value="Grade 8-A">Grade 8-A</SelectItem>
                <SelectItem value="Grade 9-A">Grade 9-A</SelectItem>
                <SelectItem value="Grade 9-B">Grade 9-B</SelectItem>
                <SelectItem value="Grade 10-A">Grade 10-A</SelectItem>
                <SelectItem value="Grade 10-B">Grade 10-B</SelectItem>
                <SelectItem value="Grade 11-A">Grade 11-A</SelectItem>
                <SelectItem value="Grade 11-B">Grade 11-B</SelectItem>
                <SelectItem value="Grade 12-A">Grade 12-A</SelectItem>
                <SelectItem value="Grade 12-B">Grade 12-B</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-1.5">
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Export</span>
            </Button>
            <Button variant="outline" size="sm" className="gap-1.5">
              <Upload className="h-4 w-4" />
              <span className="hidden sm:inline">Import</span>
            </Button>
            <Dialog open={addDialogOpen} onOpenChange={(open) => { setAddDialogOpen(open); if (!open) setFormStep(0) }}>
              <DialogTrigger asChild>
                <Button size="sm" className="gap-1.5">
                  <UserPlus className="h-4 w-4" />
                  Add Student
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Add New Student</DialogTitle>
                  <DialogDescription>
                    Fill in the details to enroll a new student.
                  </DialogDescription>
                </DialogHeader>
                {/* Progress Steps */}
                <div className="flex items-center gap-2 py-2">
                  {steps.map((step, i) => (
                    <div key={step} className="flex items-center gap-2 flex-1">
                      <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                        i <= formStep ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      }`}>
                        {i + 1}
                      </div>
                      <span className={`text-xs font-medium hidden sm:inline ${
                        i <= formStep ? "text-foreground" : "text-muted-foreground"
                      }`}>
                        {step}
                      </span>
                      {i < steps.length - 1 && (
                        <div className={`h-px flex-1 ${i < formStep ? "bg-primary" : "bg-border"}`} />
                      )}
                    </div>
                  ))}
                </div>
                {/* Step Content */}
                <div className="space-y-4 py-4 min-h-[200px]">
                  {formStep === 0 && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>First Name</Label>
                        <Input placeholder="Enter first name" />
                      </div>
                      <div className="space-y-2">
                        <Label>Last Name</Label>
                        <Input placeholder="Enter last name" />
                      </div>
                      <div className="space-y-2">
                        <Label>Date of Birth</Label>
                        <Input type="date" />
                      </div>
                      <div className="space-y-2">
                        <Label>Gender</Label>
                        <Select>
                          <SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2 col-span-2">
                        <Label>Email Address</Label>
                        <Input type="email" placeholder="student@email.com" />
                      </div>
                    </div>
                  )}
                  {formStep === 1 && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Parent / Guardian Name</Label>
                        <Input placeholder="Full name" />
                      </div>
                      <div className="space-y-2">
                        <Label>Relationship</Label>
                        <Select>
                          <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="father">Father</SelectItem>
                            <SelectItem value="mother">Mother</SelectItem>
                            <SelectItem value="guardian">Guardian</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Phone Number</Label>
                        <Input type="tel" placeholder="(555) 000-0000" />
                      </div>
                      <div className="space-y-2">
                        <Label>Email Address</Label>
                        <Input type="email" placeholder="parent@email.com" />
                      </div>
                      <div className="space-y-2 col-span-2">
                        <Label>Home Address</Label>
                        <Input placeholder="Full address" />
                      </div>
                    </div>
                  )}
                  {formStep === 2 && (
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Class / Grade</Label>
                        <Select>
                          <SelectTrigger><SelectValue placeholder="Select class" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="8a">Grade 8-A</SelectItem>
                            <SelectItem value="9a">Grade 9-A</SelectItem>
                            <SelectItem value="9b">Grade 9-B</SelectItem>
                            <SelectItem value="10a">Grade 10-A</SelectItem>
                            <SelectItem value="10b">Grade 10-B</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Academic Year</Label>
                        <Select>
                          <SelectTrigger><SelectValue placeholder="Select year" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="2025-2026">2025-2026</SelectItem>
                            <SelectItem value="2024-2025">2024-2025</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Previous School</Label>
                        <Input placeholder="School name (optional)" />
                      </div>
                      <div className="space-y-2">
                        <Label>Enrollment Date</Label>
                        <Input type="date" />
                      </div>
                    </div>
                  )}
                  {formStep === 3 && (
                    <div className="space-y-4">
                      <div className="rounded-lg border-2 border-dashed border-border p-8 text-center">
                        <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                        <p className="text-sm font-medium text-foreground">
                          Drop files here or click to upload
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Birth certificate, transcripts, ID photo (PDF, JPG, PNG)
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between pt-2">
                  <Button
                    variant="outline"
                    onClick={() => setFormStep(Math.max(0, formStep - 1))}
                    disabled={formStep === 0}
                  >
                    Previous
                  </Button>
                  {formStep < steps.length - 1 ? (
                    <Button onClick={() => setFormStep(formStep + 1)}>
                      Next
                    </Button>
                  ) : (
                    <Button onClick={() => setAddDialogOpen(false)}>
                      Enroll Student
                    </Button>
                  )}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Bulk Action Bar */}
        {selected.length > 0 && (
          <div className="flex items-center gap-3 border-b border-border bg-primary/5 px-4 py-2.5">
            <span className="text-sm font-medium text-foreground">
              {selected.length} selected
            </span>
            <Button variant="outline" size="sm">Assign Class</Button>
            <Button variant="outline" size="sm" className="gap-1.5">
              <Mail className="h-3.5 w-3.5" />
              Email
            </Button>
            <Button variant="outline" size="sm" className="text-destructive border-destructive/30 hover:bg-destructive/10">
              <Trash2 className="h-3.5 w-3.5 mr-1.5" />
              Delete
            </Button>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead className="w-12">
                  <Checkbox
                    checked={selected.length === filtered.length && filtered.length > 0}
                    onCheckedChange={toggleAll}
                    aria-label="Select all"
                  />
                </TableHead>
                <TableHead>Student</TableHead>
                <TableHead>ID</TableHead>
                <TableHead>Class</TableHead>
                <TableHead className="hidden md:table-cell">Parent</TableHead>
                <TableHead className="hidden lg:table-cell">GPA</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((student) => (
                <TableRow key={student.id} className="group">
                  <TableCell>
                    <Checkbox
                      checked={selected.includes(student.id)}
                      onCheckedChange={() => toggleOne(student.id)}
                      aria-label={`Select ${student.name}`}
                    />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                          {student.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {student.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {student.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground font-mono">
                    {student.id}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-normal">
                      {student.class}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                    {student.parent}
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <span className="text-sm font-semibold text-foreground">
                      {student.gpa}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={`capitalize ${statusColors[student.status]}`}
                    >
                      {student.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Actions</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          View Profile
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Pencil className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Mail className="mr-2 h-4 w-4" />
                          Send Email
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between border-t border-border px-4 py-3">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-medium text-foreground">{filtered.length}</span> of{" "}
            <span className="font-medium text-foreground">{students.length}</span> students
          </p>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
              1
            </Button>
            <Button variant="outline" size="sm">2</Button>
            <Button variant="outline" size="sm">3</Button>
            <Button variant="outline" size="sm">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
