"use client"

import { DashboardSidebar } from "./dashboard-sidebar"
import { ProfileDropdown } from "./profile-dropdown"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"

interface DashboardLayoutProps {
  children: React.ReactNode
  title?: string
}

export function DashboardLayout({ children, title }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen bg-white dark:bg-slate-950">
      {/* Sidebar */}
      <DashboardSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation */}
        <header className="bg-white dark:bg-slate-900 border-b border-blue-200 dark:border-blue-900 h-16 flex items-center justify-between px-4 md:px-8 shadow-sm">
          {/* Title */}
          <div className="flex-1 md:ml-0 ml-12">
            {title && (
              <h1 className="text-2xl font-bold text-blue-900 dark:text-blue-100">{title}</h1>
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950"
            >
              <Bell className="w-5 h-5" />
            </Button>
            <ProfileDropdown />
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
