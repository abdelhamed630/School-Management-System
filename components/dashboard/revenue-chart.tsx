"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Line,
  LineChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

const data = [
  { month: "Jan", collected: 125000, pending: 15000 },
  { month: "Feb", collected: 132000, pending: 12000 },
  { month: "Mar", collected: 128000, pending: 18000 },
  { month: "Apr", collected: 145000, pending: 10000 },
  { month: "May", collected: 138000, pending: 14000 },
  { month: "Jun", collected: 152000, pending: 8000 },
  { month: "Jul", collected: 148000, pending: 11000 },
  { month: "Aug", collected: 155000, pending: 9000 },
]

export function RevenueChart() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">
          Fee Collection Overview
        </CardTitle>
        <CardDescription>
          Monthly collected vs pending fees
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="hsl(var(--border))"
              />
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                tickFormatter={(v) => `$${v / 1000}k`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "hsl(var(--foreground))",
                }}
                formatter={(value: number) =>
                  `$${value.toLocaleString()}`
                }
              />
              <Line
                type="monotone"
                dataKey="collected"
                stroke="hsl(var(--chart-2))"
                strokeWidth={2}
                dot={{ r: 3, fill: "hsl(var(--chart-2))" }}
                name="Collected"
              />
              <Line
                type="monotone"
                dataKey="pending"
                stroke="hsl(var(--chart-3))"
                strokeWidth={2}
                dot={{ r: 3, fill: "hsl(var(--chart-3))" }}
                name="Pending"
                strokeDasharray="5 5"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
