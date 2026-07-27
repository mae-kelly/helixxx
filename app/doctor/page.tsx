"use client"

import { PageHeader } from "@/components/page-header"
import { StatCard } from "@/components/stat-card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { patients, literature } from "@/lib/mock-data"
import { useAppStore } from "@/lib/store"
import {
  Users,
  AlertTriangle,
  FileText,
  ClipboardList,
  ArrowRight,
  BookOpen,
  ExternalLink,
  Upload,
  Building2,
} from "lucide-react"
import Link from "next/link"

const QUICK_ACTIONS = [
  { href: "/doctor/results", label: "Review Results", icon: FileText },
  { href: "/doctor/upload", label: "Upload Panel", icon: Upload },
  { href: "/doctor/vendors", label: "Vendor Connections", icon: Building2 },
  { href: "/doctor/plans", label: "Manage Protocols", icon: ClipboardList },
  { href: "/doctor/literature", label: "Search Literature", icon: ExternalLink },
]

export default function DoctorDashboard() {
  const { userProfile } = useAppStore()
  const patientsNeedingReview = patients.filter((p) => p.status === "needs-review")
  const totalAlerts = patients.reduce((acc, p) => acc + p.alerts.length, 0)

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Clinician Console"
        title={userProfile?.name || "Dr. Smith"}
        description="Roster status, flagged panels, and supporting evidence."
      >
        <div className="flex items-center gap-4 border border-border bg-card px-3 py-2">
          <div>
            <p className="mono-label">Queue</p>
            <p className="mt-1 font-mono text-xs tabular text-foreground">
              {String(patientsNeedingReview.length).padStart(2, "0")}
            </p>
          </div>
          <span aria-hidden="true" className="h-7 w-px bg-border" />
          <div>
            <p className="mono-label">Flags</p>
            <p className="mt-1 font-mono text-xs tabular text-destructive">
              {String(totalAlerts).padStart(2, "0")}
            </p>
          </div>
          <span aria-hidden="true" className="h-7 w-px bg-border" />
          <div>
            <p className="mono-label">Feeds</p>
            <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-success">
              <span aria-hidden="true" className="signal-dot" />
              4 Up
            </p>
          </div>
        </div>
      </PageHeader>

      {/* Stats */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Roster" value={patients.length} subtitle="Athletes under management" icon={Users} />
        <StatCard
          title="Awaiting Review"
          value={patientsNeedingReview.length}
          subtitle="Panels returned, unread"
          icon={FileText}
          variant="warning"
        />
        <StatCard
          title="Open Flags"
          value={totalAlerts}
          subtitle="Out-of-range markers"
          icon={AlertTriangle}
          variant="destructive"
        />
        <StatCard
          title="Protocols Pending"
          value={patients.filter((p) => p.status === "pending-plan").length}
          subtitle="Drafted, awaiting sign-off"
          icon={ClipboardList}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Review queue */}
        <section className="ticked border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <p className="mono-label">Review Queue</p>
            <Link
              href="/doctor/results"
              className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-primary hover:underline"
            >
              All Results
              <ArrowRight className="h-3 w-3" strokeWidth={2} />
            </Link>
          </div>
          <div className="flex flex-col">
            {patientsNeedingReview.map((patient) => (
              <Link
                key={patient.id}
                href="/doctor/results"
                className="flex items-center justify-between gap-3 border-b border-border/60 px-4 py-3 transition-colors last:border-b-0 hover:bg-secondary/40"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar className="h-8 w-8 rounded-none border border-border">
                    <AvatarImage src={patient.avatar || "/placeholder.svg"} alt="" />
                    <AvatarFallback className="rounded-none bg-secondary font-mono text-xs text-muted-foreground">
                      {patient.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-medium text-foreground">{patient.name}</p>
                    <p className="mono-label mt-1">
                      Last seen {new Date(patient.lastVisit).toLocaleDateString("en-US", { dateStyle: "medium" })}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap justify-end gap-1">
                  {patient.alerts.map((alert) => (
                    <span
                      key={alert}
                      className="border border-destructive/40 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-destructive"
                    >
                      {alert}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Literature */}
        <section className="border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <p className="mono-label">Supporting Evidence</p>
            <Link
              href="/doctor/literature"
              className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-primary hover:underline"
            >
              Library
              <BookOpen className="h-3 w-3" strokeWidth={2} />
            </Link>
          </div>
          <div className="flex flex-col">
            {literature.slice(0, 3).map((item) => (
              <article
                key={item.id}
                className="border-b border-border/60 px-4 py-3 transition-colors last:border-b-0 hover:bg-secondary/40"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[13px] font-medium leading-snug text-foreground">{item.title}</h3>
                  <span className="shrink-0 border border-primary/40 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">
                    {item.relevance}
                  </span>
                </div>
                <p className="mono-label mt-1.5">
                  {item.journal} · {item.year}
                </p>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{item.summary}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      {/* Quick actions as a uniform command strip */}
      <section className="border border-border bg-card">
        <div className="border-b border-border px-4 py-3">
          <p className="mono-label">Actions</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {QUICK_ACTIONS.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="flex items-center gap-2 border-b border-r border-border px-4 py-3 text-xs text-muted-foreground transition-colors hover:bg-secondary/50 hover:text-foreground"
            >
              <action.icon className="h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={1.75} />
              {action.label}
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
