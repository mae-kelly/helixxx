"use client"

import { useState } from "react"
import { PageHeader } from "@/components/page-header"
import { StatCard } from "@/components/stat-card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { lifestylePlan } from "@/lib/mock-data"
import { useAppStore } from "@/lib/store"
import { Flame, Target, ChevronRight, Trophy, Calendar, CheckCircle, Upload, Activity } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

const dailyTasks = [
  {
    id: "1",
    task: "Iron (50mg) on empty stomach — alternate day",
    category: "Supplements",
    marker: "Ferritin 18 ng/mL",
    completed: true,
    xp: 15,
  },
  {
    id: "2",
    task: "Creatine (5g)",
    category: "Supplements",
    marker: "Repeat-sprint output",
    completed: true,
    xp: 10,
  },
  {
    id: "3",
    task: "Hit 7.2g/kg carbohydrate target",
    category: "Fueling",
    marker: "Energy availability",
    completed: false,
    xp: 25,
  },
  {
    id: "4",
    task: "Eccentric hamstring protocol",
    category: "Recovery",
    marker: "COL5A1 TT",
    completed: false,
    xp: 30,
  },
  {
    id: "5",
    task: "No caffeine after 10am",
    category: "Sleep",
    marker: "CYP1A2 slow",
    completed: false,
    xp: 15,
  },
  {
    id: "6",
    task: "In bed by 22:15 for 8.9h target",
    category: "Sleep",
    marker: "In-season load",
    completed: false,
    xp: 25,
  },
  {
    id: "7",
    task: "Log session RPE and soreness",
    category: "Recovery",
    marker: "IL-6 GG",
    completed: false,
    xp: 15,
  },
]

export default function PatientDashboard() {
  const { userProfile, gamification, addXP, dailyCheckIn } = useAppStore()
  const [tasks, setTasks] = useState(dailyTasks)
  const completedCount = tasks.filter((t) => t.completed).length

  const today = new Date()
  const hasCheckedInToday = dailyCheckIn?.date === today.toDateString()

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          if (!task.completed) {
            addXP(task.xp)
          }
          return { ...task, completed: !task.completed }
        }
        return task
      }),
    )
  }

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Athlete Console"
        title={userProfile?.name || "Athlete"}
        description="Your protocol for today, derived from your most recent panel."
      >
        <div className="flex items-center gap-4 border border-border bg-card px-3 py-2">
          <div>
            <p className="mono-label">Panel</p>
            <p className="mt-1 font-mono text-xs tabular text-foreground">12 JUN</p>
          </div>
          <span aria-hidden="true" className="h-7 w-px bg-border" />
          <div>
            <p className="mono-label">Cycle</p>
            <p className="mt-1 font-mono text-xs tabular text-foreground">
              {String(gamification.level).padStart(2, "0")}
            </p>
          </div>
          <span aria-hidden="true" className="h-7 w-px bg-border" />
          <div>
            <p className="mono-label">Status</p>
            <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-success">
              <span aria-hidden="true" className="signal-dot" />
              Live
            </p>
          </div>
        </div>
      </PageHeader>

      {!hasCheckedInToday && (
        <div className="flex items-center justify-between border border-accent/40 bg-accent/5 p-4">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-8 w-px flex-shrink-0 bg-accent" />
            <div>
              <p className="mono-label text-accent">Action Required</p>
              <p className="mt-1 text-sm text-foreground">
                Daily check-in is open. Subjective data feeds your next protocol adjustment.
              </p>
            </div>
          </div>
          <Button asChild variant="outline" className="border-accent/40 bg-transparent hover:bg-accent/10">
            <Link href="/patient/check-in">
              Check In
              <ChevronRight className="ml-1 h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </Button>
        </div>
      )}

      {/* Stats */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Protocol Adherence"
          value={`${Math.round((completedCount / tasks.length) * 100)}%`}
          subtitle={`${completedCount} of ${tasks.length} items logged today`}
          icon={Target}
        />
        <StatCard
          title="Consecutive Days"
          value={gamification.currentStreak}
          subtitle={gamification.currentStreak > 0 ? "Compliance streak active" : "No active streak"}
          icon={Flame}
          variant={gamification.currentStreak > 0 ? "success" : "warning"}
        />
        <StatCard
          title="Ferritin"
          value="18"
          subtitle="ng/mL — below endurance threshold"
          icon={Activity}
          variant="warning"
          trend="up"
          trendValue="+3"
        />
        <StatCard
          title="Days To Retest"
          value="42"
          subtitle="Iron panel, scheduled 08 Sep"
          icon={Calendar}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="ticked border border-border bg-card lg:col-span-2">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <p className="mono-label">Today&apos;s Protocol</p>
            <span className="font-mono text-xs text-muted-foreground">
              {completedCount} / {tasks.length} logged
            </span>
          </div>

          {/* Column headers keep the list readable as a data table */}
          <div className="grid grid-cols-[auto_1fr_120px_150px] items-center gap-3 border-b border-border px-4 py-2">
            <span className="w-4" />
            <span className="mono-label">Item</span>
            <span className="mono-label">Domain</span>
            <span className="mono-label">Driven By</span>
          </div>

          <div className="flex flex-col">
            {tasks.map((task) => (
              <div
                key={task.id}
                className={cn(
                  "grid grid-cols-[auto_1fr_120px_150px] items-center gap-3 border-b border-border/60 px-4 py-2.5 transition-colors last:border-b-0",
                  task.completed ? "bg-success/5" : "hover:bg-secondary/40",
                )}
              >
                <Checkbox
                  id={task.id}
                  checked={task.completed}
                  onCheckedChange={() => toggleTask(task.id)}
                  className="h-4 w-4 rounded-none border-border data-[state=checked]:border-success data-[state=checked]:bg-success"
                />
                <label
                  htmlFor={task.id}
                  className={cn(
                    "cursor-pointer text-[13px] leading-snug",
                    task.completed ? "text-muted-foreground line-through" : "text-foreground",
                  )}
                >
                  {task.task}
                </label>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {task.category}
                </span>
                <span className="truncate font-mono text-[10px] uppercase tracking-wider text-primary">
                  {task.marker}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {/* Flagged constraints — the non-obvious findings that change behavior */}
          <div className="border border-border bg-card">
            <div className="border-b border-border px-4 py-3">
              <p className="mono-label">Active Constraints</p>
            </div>
            <div className="flex flex-col">
              {[
                { code: "COL5A1 TT", note: "Eccentric hamstring work is mandatory", tone: "text-destructive" },
                { code: "IL-6 GG", note: "48-72h between maximal sessions", tone: "text-warning" },
                { code: "CYP1A2", note: "No caffeine after 10:00", tone: "text-warning" },
                { code: "Ferritin", note: "Iron away from coffee and calcium", tone: "text-warning" },
              ].map((item) => (
                <div key={item.code} className="border-b border-border/60 px-4 py-2.5 last:border-b-0">
                  <p className={cn("font-mono text-[10px] uppercase tracking-wider", item.tone)}>{item.code}</p>
                  <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{item.note}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="border border-border bg-card">
            <div className="border-b border-border px-4 py-3">
              <p className="mono-label">Jump To</p>
            </div>
            <div className="grid grid-cols-2">
              {[
                { href: "/patient/challenges", label: "Blocks", icon: Target },
                { href: "/patient/achievements", label: "Milestones", icon: Trophy },
                { href: "/patient/accountability", label: "Partner", icon: CheckCircle },
                { href: "/patient/upload", label: "Upload", icon: Upload },
              ].map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className="flex items-center gap-2 border-b border-r border-border px-3 py-2.5 text-xs text-muted-foreground transition-colors last:border-r-0 hover:bg-secondary/50 hover:text-foreground"
                >
                  <action.icon className="h-3.5 w-3.5 flex-shrink-0" strokeWidth={1.75} />
                  {action.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <p className="mono-label">Protocol Summary</p>
          <Link
            href="/patient/plan"
            className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-primary hover:underline"
          >
            Full Plan
            <ChevronRight className="h-3 w-3" strokeWidth={2} />
          </Link>
        </div>
        <div className="grid divide-border sm:grid-cols-2 sm:divide-x lg:grid-cols-3">
          <div className="p-4">
            <p className="mono-label text-primary">Supplementation</p>
            <ul className="mt-2.5 flex flex-col gap-1.5">
              {lifestylePlan.supplements.items.slice(0, 3).map((supp) => (
                <li key={supp.name} className="flex justify-between gap-2 text-xs text-muted-foreground">
                  <span className="text-foreground">{supp.name}</span>
                  <span className="font-mono">{supp.dosage}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-border p-4 sm:border-t-0">
            <p className="mono-label text-destructive">Restricted</p>
            <div className="mt-2.5 flex flex-wrap gap-1">
              {lifestylePlan.diet.avoidList.slice(0, 4).map((food) => (
                <span
                  key={food}
                  className="border border-destructive/40 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-destructive"
                >
                  {food}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-border p-4 lg:border-t-0">
            <p className="mono-label text-success">Fueling Targets</p>
            <ul className="mt-2.5 flex flex-col gap-1.5 font-mono text-xs text-muted-foreground">
              <li className="flex justify-between">
                <span>Carbohydrate</span>
                <span className="text-foreground">7.2 g/kg</span>
              </li>
              <li className="flex justify-between">
                <span>Protein</span>
                <span className="text-foreground">1.9 g/kg</span>
              </li>
              <li className="flex justify-between">
                <span>Fluid</span>
                <span className="text-foreground">4.1 L/day</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border border-border bg-card">
        <div className="border-b border-border px-4 py-3">
          <p className="mono-label">Analysis — Week 24</p>
        </div>
        <div className="flex flex-col">
          {[
            {
              tone: "border-l-success",
              finding: "Ferritin trending up 3 ng/mL since supplementation began on 12 Jun.",
              basis: "Iron panel, 2 draws",
            },
            {
              tone: "border-l-primary",
              finding: "Session RPE drops an average of 1.4 points when sleep exceeds 8.5 hours.",
              basis: "41 logged sessions",
            },
            {
              tone: "border-l-warning",
              finding: "Reported hamstring tightness clusters 48h after maximal sprint exposure.",
              basis: "COL5A1 TT, subjective logs",
            },
          ].map((item) => (
            <div
              key={item.finding}
              className={cn("border-b border-l-2 border-border/60 px-4 py-3 last:border-b-0", item.tone)}
            >
              <p className="text-[13px] leading-relaxed text-foreground">{item.finding}</p>
              <p className="mono-label mt-1.5">{item.basis}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
