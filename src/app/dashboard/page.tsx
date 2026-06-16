import { Sidebar } from "@/components/common/sidebar"
import { ThemeToggle } from "@/components/common/theme-toggle"
import {
  AnalyticsCards,
  WeeklyBookingsChart,
} from "@/components/common/analytics-cards"
import { ReservationsTable } from "@/components/common/reservations-table"
import { Button } from "@/components/ui/button"
import { Plus, Bell } from "lucide-react"

export default function Page() {



  
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />

      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between gap-4 border-b border-border px-5 lg:px-8">
          <div>
            <h1 className="text-lg font-semibold tracking-tight">Dashboard</h1>
            <p className="hidden text-sm text-muted-foreground sm:block">
              Friday, June 6, 2026
            </p>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              className="flex size-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Notifications"
            >
              <Bell className="size-4" aria-hidden="true" />
            </button>
            <Button className="gap-2">
              <Plus className="size-4" aria-hidden="true" />
              New reservation
            </Button>
          </div>
        </header>

        <div className="flex flex-1 flex-col gap-6 p-5 lg:p-8">
          <AnalyticsCards />

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="xl:col-span-2">
              <ReservationsTable />
            </div>
            <div className="xl:col-span-1">
              <WeeklyBookingsChart />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
