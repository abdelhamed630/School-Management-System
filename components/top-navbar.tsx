"use client"

import { useState } from "react"
import { useTheme } from "next-themes"
import {
  Bell,
  Search,
  Sun,
  Moon,
  Plus,
  UserPlus,
  BookOpen,
  School,
  ClipboardPlus,
  ChevronDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

const notifications = [
  {
    id: 1,
    title: "New enrollment request",
    description: "Sarah Johnson submitted an enrollment application",
    time: "2 min ago",
    unread: true,
  },
  {
    id: 2,
    title: "Fee payment received",
    description: "Payment of $2,500 received from Class 10-A",
    time: "15 min ago",
    unread: true,
  },
  {
    id: 3,
    title: "Attendance alert",
    description: "Class 8-B has 5 absent students today",
    time: "1 hour ago",
    unread: false,
  },
  {
    id: 4,
    title: "Exam results published",
    description: "Mid-term results for Grade 9 are ready",
    time: "3 hours ago",
    unread: false,
  },
]

export function TopNavbar() {
  const { theme, setTheme } = useTheme()
  const [searchFocused, setSearchFocused] = useState(false)
  const unreadCount = notifications.filter((n) => n.unread).length

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-card px-6">
      {/* Search */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search students, teachers, classes..."
          className={`pl-9 transition-all ${searchFocused ? "ring-2 ring-primary/20" : ""}`}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
      </div>

      <div className="flex items-center gap-2">
        {/* Quick Actions */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="sm" className="gap-1.5">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Quick Add</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Quick Actions</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <UserPlus className="mr-2 h-4 w-4" />
              Add Student
            </DropdownMenuItem>
            <DropdownMenuItem>
              <BookOpen className="mr-2 h-4 w-4" />
              Add Teacher
            </DropdownMenuItem>
            <DropdownMenuItem>
              <ClipboardPlus className="mr-2 h-4 w-4" />
              Create Exam
            </DropdownMenuItem>
            <DropdownMenuItem>
              <School className="mr-2 h-4 w-4" />
              Add Class
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Theme Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="text-muted-foreground"
        >
          <Sun className="h-[18px] w-[18px] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[18px] w-[18px] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>

        {/* Notifications */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="relative text-muted-foreground">
              <Bell className="h-[18px] w-[18px]" />
              {unreadCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground">
                  {unreadCount}
                </span>
              )}
              <span className="sr-only">Notifications</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-80 p-0">
            <div className="flex items-center justify-between border-b border-border p-4">
              <h3 className="text-sm font-semibold text-foreground">Notifications</h3>
              <Badge variant="secondary" className="text-xs">
                {unreadCount} new
              </Badge>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`flex gap-3 border-b border-border p-4 last:border-0 ${notification.unread ? "bg-primary/5" : ""}`}
                >
                  <div
                    className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${notification.unread ? "bg-primary" : "bg-transparent"}`}
                  />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium text-foreground leading-relaxed">
                      {notification.title}
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {notification.description}
                    </p>
                    <p className="text-xs text-muted-foreground/70">{notification.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-border p-3">
              <Button variant="ghost" size="sm" className="w-full text-primary">
                View all notifications
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        {/* Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2 pl-2 pr-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
                  JD
                </AvatarFallback>
              </Avatar>
              <div className="hidden text-left md:block">
                <p className="text-sm font-medium text-foreground leading-none">John Davis</p>
                <p className="text-xs text-muted-foreground">Administrator</p>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium text-foreground">John Davis</p>
                <p className="text-xs text-muted-foreground">admin@educore.com</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profile</DropdownMenuItem>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
