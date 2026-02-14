"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CalendarDays, Clock } from "lucide-react"

const events = [
  {
    id: 1,
    title: "Parent-Teacher Meeting",
    date: "Feb 15, 2026",
    time: "10:00 AM",
  },
  {
    id: 2,
    title: "Mid-Term Exams Begin",
    date: "Feb 20, 2026",
    time: "9:00 AM",
  },
  {
    id: 3,
    title: "Sports Day",
    date: "Mar 01, 2026",
    time: "8:00 AM",
  },
]

export function UpcomingEvents() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">
          Upcoming Events
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {events.map((event) => (
          <div
            key={event.id}
            className="flex gap-3 rounded-lg border border-border p-3"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <CalendarDays className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 space-y-0.5">
              <p className="text-sm font-medium text-foreground leading-relaxed">
                {event.title}
              </p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span>{event.date}</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {event.time}
                </span>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
