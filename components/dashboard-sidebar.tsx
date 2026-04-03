"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Home, FileText, Megaphone, Settings, Users, BarChart3 } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface NavItem {
  label: string
  icon: React.ReactNode
  href: string
  active?: boolean
}

const navItems: NavItem[] = [
  { label: "Dashboard", icon: <Home className="w-5 h-5" />, href: "/dashboard" },
  { label: "Announcements", icon: <Megaphone className="w-5 h-5" />, href: "/dashboard/announcements" },
  { label: "News", icon: <FileText className="w-5 h-5" />, href: "/dashboard/news" },
  { label: "Reports", icon: <BarChart3 className="w-5 h-5" />, href: "/dashboard/reports" },
  { label: "Users", icon: <Users className="w-5 h-5" />, href: "/dashboard/users" },
]

export function DashboardSidebar() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleSidebar = () => {
    setIsOpen(!isOpen)
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="md:hidden fixed top-4 left-4 z-40">
        <Button
          variant="outline"
          size="icon"
          onClick={toggleSidebar}
          className="border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-950"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 h-screen w-64 bg-gradient-to-b from-blue-50 to-blue-100 dark:from-blue-950 dark:to-slate-900 border-r border-blue-200 dark:border-blue-900 pt-6 transition-transform duration-300 ease-in-out z-30",
          "md:relative md:translate-x-0 md:pt-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo/Header */}
        <div className="px-6 py-4 border-b border-blue-200 dark:border-blue-900 md:border-0 md:pb-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <div>
              <h2 className="text-lg font-bold text-blue-900 dark:text-blue-100">Municipality</h2>
              <p className="text-xs text-blue-700 dark:text-blue-400">Admin Portal</p>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="mt-8 px-4 space-y-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <Button
                variant="ghost"
                className="w-full justify-start gap-3 text-blue-900 dark:text-blue-100 hover:bg-blue-200 dark:hover:bg-blue-900 h-10"
                onClick={() => setIsOpen(false)}
              >
                {item.icon}
                <span>{item.label}</span>
              </Button>
            </Link>
          ))}
        </nav>

        {/* Footer Info */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-200 dark:border-blue-900 bg-white dark:bg-slate-950">
          <p className="text-xs text-blue-700 dark:text-blue-400">
            Municipality Admin Portal v1.0
          </p>
        </div>
      </aside>
    </>
  )
}
