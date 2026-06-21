"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/mode-toggle"
import { BookOpen, LogOut, PieChart, TestTube, User, BookText } from "lucide-react"
import { MobileNav } from "@/app/mobile-nav"

export default function Navbar() {
  const pathname = usePathname()
  const isLoggedIn = pathname !== "/" && pathname !== "/user-info"

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center">
          <MobileNav isLoggedIn={isLoggedIn} />
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <BookOpen className="h-5 w-5" />
            <span className="hidden sm:inline">Personalized Learning System</span>
            <span className="sm:hidden">PLS</span>
          </Link>
        </div>
        <div className="flex items-center gap-2">
          {isLoggedIn && (
            <>
              <Button variant="ghost" size="sm" className="hidden md:flex" asChild>
                <Link href="/dashboard">
                  <PieChart className="h-4 w-4 mr-2" />
                  Dashboard
                </Link>
              </Button>
              <Button variant="ghost" size="sm" className="hidden md:flex" asChild>
                <Link href="/subject-info">
                  <BookText className="h-4 w-4 mr-2" />
                  Add Subject
                </Link>
              </Button>
              <Button variant="ghost" size="sm" className="hidden md:flex" asChild>
                <Link href="/test">
                  <TestTube className="h-4 w-4 mr-2" />
                  Take a Test
                </Link>
              </Button>
              <Button variant="ghost" size="sm" className="hidden md:flex" asChild>
                <Link href="/profile">
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </Link>
              </Button>
            </>
          )}
          <ModeToggle />
          {isLoggedIn && (
            <Button variant="default" size="sm" asChild>
              <Link href="/">
                <LogOut className="h-4 w-4 mr-2" />
                <span>Logout</span>
              </Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
