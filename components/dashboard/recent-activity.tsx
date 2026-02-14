"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

const activities = [
  {
    id: 1,
    user: "Emily Clark",
    initials: "EC",
    action: "enrolled in Grade 10-A",
    time: "5 min ago",
    color: "bg-primary text-primary-foreground",
  },
  {
    id: 2,
    user: "Mr. Thompson",
    initials: "MT",
    action: "submitted exam results for Physics",
    time: "22 min ago",
    color: "bg-chart-2 text-chart-2-foreground",
  },
  {
    id: 3,
    user: "Grace Lee",
    initials: "GL",
    action: "paid tuition fee - $1,200",
    time: "1 hr ago",
    color: "bg-chart-3 text-chart-3-foreground",
  },
  {
    id: 4,
    user: "Admin",
    initials: "AD",
    action: "created new class: Grade 7-C",
    time: "2 hrs ago",
    color: "bg-chart-5 text-chart-5-foreground",
  },
]

export function RecentActivity() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3">
            <Avatar className="h-8 w-8 shrink-0">
              <AvatarFallback
                className={`${activity.color} text-[10px] font-semibold`}
              >
                {activity.initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-0.5">
              <p className="text-sm text-foreground leading-relaxed">
                <span className="font-medium">{activity.user}</span>{" "}
                {activity.action}
              </p>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
