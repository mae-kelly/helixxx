"use client"

import { useMemo, useState } from "react"
import { Search, Check } from "lucide-react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { SPORTS, CATEGORY_LABELS, CATEGORY_ORDER, searchSports, type SportCategory } from "@/lib/sports"

interface SportSelectorProps {
  value: string
  onChange: (sportId: string) => void
}

export function SportSelector({ value, onChange }: SportSelectorProps) {
  const [query, setQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<SportCategory | "all">("all")

  const results = useMemo(() => {
    const base = query.trim() ? searchSports(query) : SPORTS
    return activeCategory === "all" ? base : base.filter((s) => s.category === activeCategory)
  }, [query, activeCategory])

  const grouped = useMemo(() => {
    return CATEGORY_ORDER.map((category) => ({
      category,
      sports: results.filter((s) => s.category === category),
    })).filter((g) => g.sports.length > 0)
  }, [results])

  const selected = SPORTS.find((s) => s.id === value)

  return (
    <div className="space-y-5">
      <div className="text-center">
        <h2 className="mb-2 text-2xl font-medium tracking-tight text-foreground">What do you compete in?</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {SPORTS.length} sports, each with its own dossier. Your sport determines which panels get ordered — generic
          testing gives generic answers.
        </p>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search sport or position — try baseball, catcher, marathon..."
          className="pl-9"
          aria-label="Search sports"
        />
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        <button
          type="button"
          onClick={() => setActiveCategory("all")}
          className={cn(
            "rounded-full border px-3 py-1 font-mono text-xs uppercase tracking-wider transition-colors",
            activeCategory === "all"
              ? "border-primary/40 bg-primary/10 text-primary"
              : "border-border bg-card text-muted-foreground hover:border-primary/40",
          )}
        >
          All
        </button>
        {CATEGORY_ORDER.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={cn(
              "rounded-full border px-3 py-1 font-mono text-xs uppercase tracking-wider transition-colors",
              activeCategory === category
                ? "border-primary/40 bg-primary/10 text-primary"
                : "border-border bg-card text-muted-foreground hover:border-primary/40",
            )}
          >
            {CATEGORY_LABELS[category]}
          </button>
        ))}
      </div>

      {selected && (
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-4">
          <div className="mb-1 flex items-center gap-2">
            <Check className="h-4 w-4 flex-shrink-0 text-primary" />
            <span className="font-medium text-foreground">{selected.label}</span>
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {CATEGORY_LABELS[selected.category]}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-pretty text-muted-foreground">{selected.tagline}</p>
        </div>
      )}

      {grouped.length === 0 && (
        <p className="py-8 text-center text-sm text-muted-foreground">
          {`No sport matches "${query}". Try a broader term, or pick the closest category above.`}
        </p>
      )}

      <div className="space-y-6">
        {grouped.map(({ category, sports }) => (
          <div key={category}>
            <h3 className="mb-2 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {CATEGORY_LABELS[category]}
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {sports.map((sport) => (
                <button
                  key={sport.id}
                  type="button"
                  onClick={() => onChange(sport.id)}
                  className={cn(
                    "rounded-xl border p-3 text-left transition-all",
                    value === sport.id
                      ? "border-primary bg-primary/10"
                      : "border-border bg-card hover:border-primary/50",
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-medium text-foreground">{sport.label}</span>
                    {value === sport.id && <Check className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-primary" />}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-pretty text-muted-foreground">{sport.tagline}</p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground/70">
                    {sport.positions.length} {sport.positionNoun.toLowerCase()} options
                  </p>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
