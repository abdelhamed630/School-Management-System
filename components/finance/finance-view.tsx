"use client"

import {
  DollarSign,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Download,
  FileText,
  CreditCard,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const financeMetrics = [
  { label: "Total Revenue", value: "$1,284,500", change: "+12.3%", icon: DollarSign, color: "bg-success/10 text-success" },
  { label: "Collected (MTD)", value: "$148,250", change: "+8.7%", icon: CheckCircle2, color: "bg-primary/10 text-primary" },
  { label: "Pending Fees", value: "$42,800", change: "-5.2%", icon: AlertCircle, color: "bg-warning/10 text-warning" },
  { label: "Overdue", value: "$12,450", change: "+2.1%", icon: CreditCard, color: "bg-destructive/10 text-destructive" },
]

const payments = [
  { id: "INV-001", student: "Sarah Johnson", class: "Grade 10-A", amount: "$2,500", type: "Tuition", date: "Feb 10, 2026", status: "paid" },
  { id: "INV-002", student: "James Wilson", class: "Grade 10-B", amount: "$2,500", type: "Tuition", date: "Feb 8, 2026", status: "paid" },
  { id: "INV-003", student: "Emma Davis", class: "Grade 9-A", amount: "$2,200", type: "Tuition", date: "Feb 15, 2026", status: "pending" },
  { id: "INV-004", student: "Michael Brown", class: "Grade 11-A", amount: "$2,800", type: "Tuition", date: "Jan 25, 2026", status: "overdue" },
  { id: "INV-005", student: "Olivia Martinez", class: "Grade 9-B", amount: "$500", type: "Lab Fee", date: "Feb 5, 2026", status: "paid" },
  { id: "INV-006", student: "William Taylor", class: "Grade 12-A", amount: "$3,000", type: "Tuition", date: "Feb 12, 2026", status: "pending" },
  { id: "INV-007", student: "Sophia Anderson", class: "Grade 8-A", amount: "$2,000", type: "Tuition", date: "Feb 1, 2026", status: "paid" },
  { id: "INV-008", student: "Daniel Thomas", class: "Grade 11-B", amount: "$2,800", type: "Tuition", date: "Jan 15, 2026", status: "overdue" },
]

const trendData = [
  { month: "Sep", revenue: 165000 },
  { month: "Oct", revenue: 155000 },
  { month: "Nov", revenue: 170000 },
  { month: "Dec", revenue: 145000 },
  { month: "Jan", revenue: 180000 },
  { month: "Feb", revenue: 148250 },
]

const statusColors: Record<string, string> = {
  paid: "bg-success/10 text-success border-success/20",
  pending: "bg-warning/10 text-warning border-warning/20",
  overdue: "bg-destructive/10 text-destructive border-destructive/20",
}

export function FinanceView() {
  return (
    <div className="space-y-6">
      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {financeMetrics.map((metric) => (
          <Card key={metric.label}>
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${metric.color}`}>
                  <metric.icon className="h-5 w-5" />
                </div>
                <span className={`text-xs font-medium ${
                  metric.change.startsWith("+") && metric.label !== "Overdue" ? "text-success" : "text-destructive"
                }`}>
                  {metric.change}
                </span>
              </div>
              <div className="mt-3">
                <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{metric.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="payments">
        <TabsList>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="overview">Overview</TabsTrigger>
        </TabsList>

        <TabsContent value="payments" className="mt-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-semibold">Recent Payments</CardTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="gap-1.5">
                    <FileText className="h-4 w-4" />
                    Generate Invoice
                  </Button>
                  <Button variant="outline" size="sm" className="gap-1.5">
                    <Download className="h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0 overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead>Invoice</TableHead>
                    <TableHead>Student</TableHead>
                    <TableHead className="hidden md:table-cell">Class</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead className="hidden md:table-cell">Type</TableHead>
                    <TableHead className="hidden lg:table-cell">Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {payments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="text-sm text-muted-foreground font-mono">{payment.id}</TableCell>
                      <TableCell className="text-sm font-medium text-foreground">{payment.student}</TableCell>
                      <TableCell className="hidden md:table-cell"><Badge variant="outline" className="font-normal">{payment.class}</Badge></TableCell>
                      <TableCell className="text-sm font-semibold text-foreground">{payment.amount}</TableCell>
                      <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{payment.type}</TableCell>
                      <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">{payment.date}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={`capitalize ${statusColors[payment.status]}`}>
                          {payment.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="overview" className="mt-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">Revenue Trend</CardTitle>
              <CardDescription>Monthly fee collection for current academic year</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[320px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--chart-2))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--chart-2))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} tickFormatter={(v) => `$${v / 1000}k`} />
                    <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px", fontSize: "12px", color: "hsl(var(--foreground))" }} formatter={(value: number) => `$${value.toLocaleString()}`} />
                    <Area type="monotone" dataKey="revenue" stroke="hsl(var(--chart-2))" fill="url(#revGrad)" strokeWidth={2} name="Revenue" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
