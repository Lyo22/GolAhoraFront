import Link from "next/link"

import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { AuthNav } from "./common/auth-nav"

export function LandingNav() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-2">

          <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 8 8" className="size-6">
            <path d="M0 0h8v8H0z" fill="none" />
            <path fill="currentColor" d="M3 8q2.5-4 .5-3Q1 7 4 3L0 2q12-.5 6 2L4 8M2 7L1 8L0 7l1-1m4-5q2 2 1-1" />
          </svg>

          <span className="text-lg font-semibold tracking-tight text-foreground">
            Gol Ahora
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="#features"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Características
          </Link>
          <Link
            href="#fields"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Canchas
          </Link>
          <Link
            href="#pricing"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Precios
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <AuthNav />
        </div>
      </nav>
    </header>
  )
}
