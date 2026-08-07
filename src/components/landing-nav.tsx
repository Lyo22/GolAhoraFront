import Link from "next/link"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { AuthNav } from "./common/auth-nav"
import { Logo } from "./ui/logo"

export function LandingNav() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo/>

        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="#features"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Características
          </Link>
          <Link
            href="/reservar"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Reservas
          </Link>
          <Link
            href="/torneos"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Torneos
          </Link>

            <Link
            href="/ligas"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Ligas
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
