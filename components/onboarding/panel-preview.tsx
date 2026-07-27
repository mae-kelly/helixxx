"use client"

import {
  Activity,
  Building2,
  Clock,
  Dna as DnaIcon,
  Eye,
  FlaskConical,
  Flame,
  HeartPulse,
  Microscope,
  Scan,
  ShieldAlert,
  TrendingUp,
  CalendarDays,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { getSport, getPosition, getRecommendedPanels, type PanelType } from "@/lib/sports"

const TYPE_ICON: Record<PanelType, typeof Activity> = {
  blood: Activity,
  genetic: DnaIcon,
  microbiome: Microscope,
  performance: TrendingUp,
  hormone: FlaskConical,
  imaging: Scan,
  neuro: Eye,
}

interface PanelPreviewProps {
  sportId: string
  positionId: string
}

export function PanelPreview({ sportId, positionId }: PanelPreviewProps) {
  const sport = getSport(sportId)
  const position = getPosition(sportId, positionId)
  const panels = getRecommendedPanels(sportId, positionId)

  if (!sport || !position) return null

  const { profile } = sport
  const markerCount = panels.reduce((sum, p) => sum + p.markers.length, 0)
  const vendorCount = new Set(panels.map((p) => p.vendor)).size
  const positionDriven = panels.filter((p) => p.source?.startsWith(position.label)).length

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <h2 className="text-2xl font-medium tracking-tight text-foreground mb-2">
          {position.label} · {sport.label}
        </h2>
        <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{sport.tagline}</p>
      </div>

      {/* Sport dossier */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="px-4 py-3 border-b border-border bg-secondary/30">
          <h3 className="text-sm font-medium text-foreground">Your sport profile</h3>
        </div>
        <dl className="divide-y divide-border">
          <div className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:gap-4">
            <dt className="flex items-center gap-2 text-xs text-muted-foreground sm:w-40 sm:shrink-0">
              <Flame className="w-3.5 h-3.5 text-primary" />
              Energy system
            </dt>
            <dd className="text-sm leading-relaxed text-foreground text-pretty">{profile.energySystem}</dd>
          </div>
          <div className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:gap-4">
            <dt className="flex items-center gap-2 text-xs text-muted-foreground sm:w-40 sm:shrink-0">
              <CalendarDays className="w-3.5 h-3.5 text-primary" />
              Season shape
            </dt>
            <dd className="text-sm leading-relaxed text-foreground text-pretty">{profile.season}</dd>
          </div>
          <div className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:gap-4">
            <dt className="flex items-center gap-2 text-xs text-muted-foreground sm:w-40 sm:shrink-0">
              <HeartPulse className="w-3.5 h-3.5 text-primary" />
              Load signature
            </dt>
            <dd className="text-sm leading-relaxed text-foreground text-pretty">{profile.loadSignature}</dd>
          </div>
          <div className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:gap-4">
            <dt className="flex items-center gap-2 text-xs text-muted-foreground sm:w-40 sm:shrink-0">
              <ShieldAlert className="w-3.5 h-3.5 text-accent" />
              Most common failure
            </dt>
            <dd className="text-sm leading-relaxed text-foreground text-pretty">{profile.dominantFailure}</dd>
          </div>
        </dl>
      </div>

      {/* Position demands + injury profile */}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="p-4 rounded-xl border border-border bg-card">
          <h3 className="text-sm font-medium text-foreground mb-1">What {position.label.toLowerCase()} demands</h3>
          <p className="text-xs leading-relaxed text-muted-foreground mb-3 text-pretty">{position.note}</p>
          <div className="flex flex-wrap gap-1.5">
            {position.demands.map((demand) => (
              <span
                key={demand}
                className="text-[11px] px-2 py-0.5 rounded-md bg-accent/10 text-accent border border-accent/30"
              >
                {demand}
              </span>
            ))}
          </div>
        </div>
        <div className="p-4 rounded-xl border border-border bg-card">
          <h3 className="text-sm font-medium text-foreground mb-1">Injuries this sport produces</h3>
          <p className="text-xs leading-relaxed text-muted-foreground mb-3 text-pretty">
            We screen the markers that precede these, not the ones that confirm them after the fact.
          </p>
          <div className="flex flex-wrap gap-1.5">
            {profile.injuryProfile.map((injury) => (
              <span
                key={injury}
                className="text-[11px] px-2 py-0.5 rounded-md bg-secondary/60 text-muted-foreground border border-border"
              >
                {injury}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Watch markers */}
      <div className="p-4 rounded-xl border border-primary/30 bg-primary/5">
        <h3 className="text-sm font-medium text-foreground mb-1">Most predictive markers for {sport.label}</h3>
        <p className="text-xs leading-relaxed text-muted-foreground mb-3 text-pretty">
          These move before your performance does. Your dashboard leads with them.
        </p>
        <div className="flex flex-wrap gap-1.5">
          {profile.watchMarkers.map((marker) => (
            <span
              key={marker}
              className="text-[11px] px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/30 font-mono"
            >
              {marker}
            </span>
          ))}
        </div>
      </div>

      {/* Counts */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="p-3 rounded-xl bg-card border border-border text-center">
          <p className="text-2xl font-medium text-primary">{panels.length}</p>
          <p className="text-xs text-muted-foreground">Panels</p>
        </div>
        <div className="p-3 rounded-xl bg-card border border-border text-center">
          <p className="text-2xl font-medium text-accent">{markerCount}</p>
          <p className="text-xs text-muted-foreground">Markers</p>
        </div>
        <div className="p-3 rounded-xl bg-card border border-border text-center">
          <p className="text-2xl font-medium text-foreground">{positionDriven}</p>
          <p className="text-xs text-muted-foreground">Position-specific</p>
        </div>
        <div className="p-3 rounded-xl bg-card border border-border text-center">
          <p className="text-2xl font-medium text-foreground">{vendorCount}</p>
          <p className="text-xs text-muted-foreground">Vendors</p>
        </div>
      </div>

      {/* Panels */}
      <div className="flex flex-col gap-3">
        {panels.map((panel) => {
          const Icon = TYPE_ICON[panel.type] ?? Activity
          return (
            <div key={panel.id} className="p-4 rounded-xl bg-card border border-border">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-medium text-foreground text-sm text-pretty">{panel.name}</h3>
                    <span
                      className={cn(
                        "text-[11px] px-2 py-0.5 rounded-full border shrink-0",
                        panel.priority === "core"
                          ? "bg-primary/10 text-primary border-primary/30"
                          : "bg-secondary text-muted-foreground border-border",
                      )}
                    >
                      {panel.priority}
                    </span>
                  </div>
                  {panel.source && (
                    <p className="text-[11px] text-accent mb-1.5">Triggered by: {panel.source}</p>
                  )}
                  <p className="text-xs leading-relaxed text-muted-foreground mb-2 text-pretty">{panel.rationale}</p>
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {panel.markers.slice(0, 6).map((marker) => (
                      <span
                        key={marker}
                        className="text-[11px] px-2 py-0.5 rounded bg-secondary/60 text-muted-foreground"
                      >
                        {marker}
                      </span>
                    ))}
                    {panel.markers.length > 6 && (
                      <span className="text-[11px] px-2 py-0.5 text-muted-foreground">
                        +{panel.markers.length - 6} more
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Building2 className="w-3 h-3" />
                      {panel.vendor}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {panel.cadence}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Sport-specific monitoring calendar */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="px-4 py-3 border-b border-border bg-secondary/30">
          <h3 className="text-sm font-medium text-foreground">Your {sport.label.toLowerCase()} testing calendar</h3>
        </div>
        <ol className="divide-y divide-border">
          {profile.monitoring.map((window, i) => (
            <li key={window.phase} className="flex items-start gap-3 px-4 py-3">
              <span className="w-6 h-6 rounded-md bg-secondary text-xs font-mono text-muted-foreground flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-foreground">{window.phase}</p>
                <p className="text-xs leading-relaxed text-muted-foreground text-pretty">{window.focus}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="p-4 rounded-xl bg-secondary/40 border border-border">
        <p className="text-xs leading-relaxed text-muted-foreground">
          We route you to existing lab and genetic vendors rather than building our own hardware, which is what keeps
          this affordable. Every recommendation generated from your results is evidence-based and cited.
        </p>
      </div>
    </div>
  )
}
