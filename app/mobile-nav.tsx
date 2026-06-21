"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"

export function MobileNav({ isLoggedIn }: { isLoggedIn: boolean }) {
  const [open, setOpen] = React.useState(false)
  const pathname = usePathname()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          className="mr-2 px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 md:hidden"
        >
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="pr-0">
        <MobileLink href="/" className="flex items-center" onOpenChange={setOpen}>
          <span className="font-bold">Personalized Learning System</span>
        </MobileLink>
        <div className="flex flex-col space-y-3 mt-8">
          {isLoggedIn ? (
            <>
              <MobileLink
                href="/dashboard"
                onOpenChange={setOpen}
                className={pathname === "/dashboard" ? "font-semibold" : ""}
              >
                Dashboard
              </MobileLink>
              <MobileLink
                href="/subject-info"
                onOpenChange={setOpen}
                className={pathname === "/subject-info" ? "font-semibold" : ""}
              >
                Add Subject
              </MobileLink>
              <MobileLink href="/test" onOpenChange={setOpen} className={pathname === "/test" ? "font-semibold" : ""}>
                Take a Test
              </MobileLink>
              <MobileLink
                href="/profile"
                onOpenChange={setOpen}
                className={pathname === "/profile" ? "font-semibold" : ""}
              >
                Profile
              </MobileLink>
            </>
          ) : (
            <MobileLink
              href="/user-info"
              onOpenChange={setOpen}
              className={pathname === "/user-info" ? "font-semibold" : ""}
            >
              Get Started
            </MobileLink>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}

interface MobileLinkProps {
  href: string
  onOpenChange?: (open: boolean) => void
  className?: string
  children: React.ReactNode
}

function MobileLink({ href, onOpenChange, className, children, ...props }: MobileLinkProps) {
  return (
    <Link
      href={href}
      onClick={() => {
        onOpenChange?.(false)
      }}
      className={className}
      {...props}
    >
      {children}
    </Link>
  )
}
