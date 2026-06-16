import { Card } from "@/components/ui/card"
import { stats, weeklyBookings } from "@/lib/reservations-data"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown } from "lucide-react"

export function AnalyticsCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.trend === "up" ? TrendingUp : TrendingDown
        const positive = stat.trend === "up"
        return (
          <Card key={stat.label} className="gap-3 p-5">
            <p className="text-sm text-muted-foreground">{stat.label}</p>
            <div className="flex items-end justify-between gap-2">
              <span className="text-3xl font-semibold tracking-tight text-card-foreground">
                {stat.value}
              </span>
              <span
                className={cn(
                  "flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                  positive
                    ? "bg-primary/15 text-primary"
                    : "bg-destructive/15 text-destructive",
                )}
              >
                <Icon className="size-3" aria-hidden="true" />
                {stat.delta}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">{stat.hint}</p>
          </Card>
        )
      })}
    </div>
  )
}

export function WeeklyBookingsChart() {
  const max = Math.max(...weeklyBookings.map((d) => d.value))

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-card-foreground">
            Bookings this week
          </h2>
          <p className="text-sm text-muted-foreground">Reservations per day</p>
        </div>
        <span className="rounded-full bg-primary/15 px-2.5 py-1 text-xs font-medium text-primary">
          468 total
        </span>
      </div>

      <div className="mt-6 flex h-44 gap-3">
        {weeklyBookings.map((d) => (
          <div key={d.day} className="flex h-full flex-1 flex-col items-center gap-2">
            <div className="flex w-full flex-1 items-end">
              <div
                className="w-full rounded-t-md bg-primary/80 transition-all hover:bg-primary"
                style={{ height: `${(d.value / max) * 100}%` }}
                title={`${d.value} bookings`}
              />
            </div>
            <span className="text-xs text-muted-foreground">{d.day}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}
