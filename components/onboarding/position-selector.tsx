"use client"

import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { getSport } from "@/lib/sports"

interface PositionSelectorProps {
  sportId: string
  value: string
  onChange: (positionId: string) => void
}

export function PositionSelector({ sportId, value, onChange }: PositionSelectorProps) {
  const sport = getSport(sportId)
  if (!sport) return null

  return (
    <div className="flex flex-col gap-3">
      {sport.positions.map((position) => {
        const selected = value === position.id
        return (
          <button
            key={position.id}
            type="button"
            onClick={() => onChange(position.id)}
            aria-pressed={selected}
            className={cn(
              "w-full p-4 rounded-xl border text-left transition-all",
              selected
                ? "border-accent bg-accent/10 neon-glow-magenta"
                : "border-border bg-card hover:border-accent/50",
            )}
          >
            <div className="flex items-start justify-between gap-3 mb-1">
              <span className="font-medium text-foreground">{position.label}</span>
              {selected && <Check className="w-4 h-4 text-accent shrink-0 mt-0.5" />}
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground mb-3 text-pretty">{position.note}</p>
            <div className="flex flex-wrap gap-1.5">
              {position.demands.map((demand) => (
                <span
                  key={demand}
                  className="text-[11px] px-2 py-0.5 rounded-md bg-secondary/60 text-muted-foreground border border-border"
                >
                  {demand}
                </span>
              ))}
            </div>
          </button>
        )
      })}
    </div>
  )
}
