"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Settings, LogOut, User } from "lucide-react"

export function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = () => {
    // TODO: Implement actual logout logic
    console.log("Logging out...")
    // Redirect to login page
    window.location.href = "/login"
  }

  const handleSettings = () => {
    // TODO: Navigate to settings page
    window.location.href = "/settings"
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="relative h-10 w-10 rounded-full p-0 border border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-950"
        >
          <Avatar className="h-10 w-10">
            <AvatarImage src="https://avatar.vercel.sh/admin" alt="Admin" />
            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-blue-600 text-white font-semibold">
              AD
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 border-blue-200 dark:border-blue-800">
        <DropdownMenuLabel className="font-semibold text-blue-900 dark:text-blue-100">
          <div className="flex flex-col space-y-1">
            <p>Administrator</p>
            <p className="text-xs font-normal text-blue-600 dark:text-blue-400">admin@municipality.gov</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-blue-200 dark:bg-blue-900" />
        <DropdownMenuItem className="cursor-pointer focus:bg-blue-50 dark:focus:bg-blue-950">
          <User className="mr-2 h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span>Profile</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          className="cursor-pointer focus:bg-blue-50 dark:focus:bg-blue-950"
          onClick={handleSettings}
        >
          <Settings className="mr-2 h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span>Settings</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator className="bg-blue-200 dark:bg-blue-900" />
        <DropdownMenuItem
          className="cursor-pointer text-red-600 dark:text-red-400 focus:bg-red-50 dark:focus:bg-red-950/20 focus:text-red-600 dark:focus:text-red-400"
          onClick={handleLogout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          <span>Logout</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
