"use client"

import { useMemo, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const DAY_LABELS = ["DOM", "LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB"]

function toISO(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
}

function startOfDay(d: Date) {
  const copy = new Date(d)
  copy.setHours(0, 0, 0, 0)
  return copy
}

function addDays(d: Date, days: number) {
  const copy = new Date(d)
  copy.setDate(copy.getDate() + days)
  return copy
}

type WeekDatePickerProps = {
  value: string
  onChange: (iso: string) => void
}

export function WeekDatePicker({ value, onChange }: WeekDatePickerProps) {
  const today = useMemo(() => startOfDay(new Date()), [])
  // Día base desde el que se muestra la semana de 7 días.
  const [weekStart, setWeekStart] = useState<Date>(today)

  const days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)),
    [weekStart],
  )

  const canGoBack = weekStart > today

  return (
    <div className="flex items-center gap-2 ">
      <button
        type="button"
        onClick={() => setWeekStart((w) => addDays(w, -7))}
        disabled={!canGoBack}
        aria-label="Semana anterior"
        className="flex size-9  cursor-pointer shrink-0  items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:border-primary/50 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border"
      >
        <ChevronLeft className="size-4  " aria-hidden="true" />
      </button>
      <div className="flex flex-1 justify-between gap-1.5">
        {days.map((day) => {
          const iso = toISO(day)
          const isSelected = iso === value
          const isPast = day < today
          return (
            <button
              key={iso}
              type="button"
              disabled={isPast}
              onClick={() => onChange(iso)}
              aria-pressed={isSelected}
              aria-label={`${DAY_LABELS[day.getDay()]} ${day.getDate()}`}
              className={cn(
                "flex cursor-pointer flex-1 flex-col items-center gap-1 rounded-xl border px-1 py-2 transition-all",
                isSelected
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-card text-foreground hover:border-primary/50",
                isPast && "cursor-not-allowed opacity-40 hover:border-border",
              )}
            >
              <span
                className={cn(
                  "text-[10px] font-semibold tracking-wide",
                  isSelected ? "text-primary-foreground/90" : "text-muted-foreground",
                )}
              >
                {DAY_LABELS[day.getDay()]}
              </span>
              <span className="text-base font-bold leading-none ">{day.getDate()}</span>
            </button>
          )
        })}
      </div>

      <button
        type="button"
        onClick={() => setWeekStart((w) => addDays(w, 7))}
        aria-label="Semana siguiente"
        className="flex cursor-pointer size-9 shrink-0 items-center justify-center rounded-lg border border-border text-foreground transition-colors hover:border-primary/50"
      >
        <ChevronRight className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}
