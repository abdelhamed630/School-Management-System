"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const data = [
  { subject: "Math", avg: 78, highest: 98 },
  { subject: "Science", avg: 82, highest: 96 },
  { subject: "English", avg: 75, highest: 94 },
  { subject: "History", avg: 80, highest: 92 },
  { subject: "Physics", avg: 72, highest: 95 },
  { subject: "Chemistry", avg: 77, highest: 93 },
]

export function ExamPerformanceChart() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">
          Exam Performance
        </CardTitle>
        <CardDescription>Average vs highest scores by subject</CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} barGap={4}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="hsl(var(--border))"
              />
              <XAxis
                dataKey="subject"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                domain={[0, 100]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "hsl(var(--foreground))",
                }}
              />
              <Bar
                dataKey="avg"
                fill="hsl(var(--chart-1))"
                radius={[4, 4, 0, 0]}
                name="Average"
              />
              <Bar
                dataKey="highest"
                fill="hsl(var(--chart-2))"
                radius={[4, 4, 0, 0]}
                name="Highest"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
