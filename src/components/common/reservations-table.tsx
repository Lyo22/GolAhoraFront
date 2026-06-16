"use client"

import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { reservations, type ReservationStatus } from "@/lib/reservations-data"
import { cn } from "@/lib/utils"
import { Search } from "lucide-react"
import { useMemo, useState } from "react"

const statusStyles: Record<ReservationStatus, string> = {
  confirmed: "bg-primary/15 text-primary border-primary/20",
  pending: "bg-chart-3/15 text-chart-3 border-chart-3/20",
  completed: "bg-muted text-muted-foreground border-border",
  cancelled: "bg-destructive/15 text-destructive border-destructive/20",
}

const filters: Array<ReservationStatus | "all"> = [
  "all",
  "confirmed",
  "pending",
  "completed",
  "cancelled",
]

export function ReservationsTable() {
  const [query, setQuery] = useState("")
  const [filter, setFilter] = useState<ReservationStatus | "all">("all")

  const rows = useMemo(() => {
    return reservations.filter((r) => {
      const matchesFilter = filter === "all" || r.status === filter
      const matchesQuery =
        r.customer.toLowerCase().includes(query.toLowerCase()) ||
        r.field.toLowerCase().includes(query.toLowerCase()) ||
        r.id.toLowerCase().includes(query.toLowerCase())
      return matchesFilter && matchesQuery
    })
  }, [query, filter])

  return (
    <Card className="gap-0 overflow-hidden p-0">
      <div className="flex flex-col gap-4 border-b border-border p-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-base font-semibold text-card-foreground">
            Recent reservations
          </h2>
          <p className="text-sm text-muted-foreground">
            {rows.length} of {reservations.length} bookings
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search bookings..."
              className="w-full pl-9 sm:w-56"
              aria-label="Search reservations"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "rounded-md px-2.5 py-1.5 text-xs font-medium capitalize transition-colors",
                  filter === f
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-accent",
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Booking</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Field</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Time</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="font-mono text-xs text-muted-foreground">
                  {r.id}
                </TableCell>
                <TableCell className="font-medium text-card-foreground">
                  {r.customer}
                </TableCell>
                <TableCell className="text-muted-foreground">{r.field}</TableCell>
                <TableCell className="text-muted-foreground">{r.date}</TableCell>
                <TableCell className="text-muted-foreground">{r.time}</TableCell>
                <TableCell className="text-muted-foreground">{r.duration}</TableCell>
                <TableCell className="text-right font-medium text-card-foreground">
                  ${r.amount}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={cn("capitalize", statusStyles[r.status])}
                  >
                    {r.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={8}
                  className="py-10 text-center text-sm text-muted-foreground"
                >
                  No reservations match your search.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </Card>
  )
}
