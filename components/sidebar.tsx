"use client"

import { cn } from "@/lib/utils"
import { useAppStore } from "@/lib/store"
import { usePathname, useRouter } from "next/navigation"
import Link from "next/link"
import {
  LayoutDashboard,
  FileText,
  Salad,
  BookOpen,
  TrendingUp,
  Settings,
  User,
  Stethoscope,
  Upload,
  Building2,
  LogOut,
  Apple,
  Dumbbell,
  MoonIcon,
  Pill,
  Sparkles,
  Trophy,
  Users,
  Target,
  CheckCircle,
  FlaskConical,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { SPORTS } from "@/lib/sports"

interface NavItem {
  name: string
  href: string
  icon: typeof LayoutDashboard
  attention?: boolean
}

interface NavGroup {
  label: string
  items: NavItem[]
}

const doctorNav: NavGroup[] = [
  {
    label: "Overview",
    items: [{ name: "Dashboard", href: "/doctor", icon: LayoutDashboard }],
  },
  {
    label: "Testing",
    items: [
      { name: "Athlete Results", href: "/doctor/results", icon: FileText },
      { name: "Upload Results", href: "/doctor/upload", icon: Upload },
      { name: "Vendor Network", href: "/doctor/vendors", icon: Building2 },
    ],
  },
  {
    label: "Intervention",
    items: [
      { name: "Performance Plans", href: "/doctor/plans", icon: Salad },
      { name: "Literature", href: "/doctor/literature", icon: BookOpen },
      { name: "Progress", href: "/doctor/progress", icon: TrendingUp },
    ],
  },
  {
    label: "System",
    items: [{ name: "Settings", href: "/doctor/settings", icon: Settings }],
  },
]

const patientNav: NavGroup[] = [
  {
    label: "Today",
    items: [
      { name: "Dashboard", href: "/patient", icon: LayoutDashboard },
      { name: "Daily Check-In", href: "/patient/check-in", icon: CheckCircle, attention: true },
    ],
  },
  {
    label: "Testing",
    items: [
      { name: "My Results", href: "/patient/results", icon: FileText },
      { name: "The Science", href: "/patient/science", icon: FlaskConical },
      { name: "Upload Results", href: "/patient/upload", icon: Upload },
    ],
  },
  {
    label: "Protocol",
    items: [
      { name: "Fueling", href: "/patient/nutrition", icon: Apple },
      { name: "Training", href: "/patient/exercise", icon: Dumbbell },
      { name: "Sleep", href: "/patient/sleep", icon: MoonIcon },
      { name: "Supplements", href: "/patient/supplements", icon: Pill },
      { name: "Lifestyle", href: "/patient/lifestyle", icon: Sparkles },
    ],
  },
  {
    label: "Adherence",
    items: [
      { name: "Blocks", href: "/patient/challenges", icon: Target },
      { name: "Accountability", href: "/patient/accountability", icon: Users },
      { name: "Milestones", href: "/patient/achievements", icon: Trophy },
      { name: "Progress", href: "/patient/progress", icon: TrendingUp },
    ],
  },
  {
    label: "System",
    items: [{ name: "Preferences", href: "/patient/preferences", icon: Settings }],
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { mode, setMode, setAuthenticated, setOnboardingComplete, userProfile, gamification } = useAppStore()
  const navGroups = mode === "doctor" ? doctorNav : patientNav

  const handleLogout = () => {
    setAuthenticated(false)
    setOnboardingComplete(false)
    router.push("/login")
  }

  const sport = SPORTS.find((s) => s.id === userProfile?.sport)
  const position = sport?.positions.find((p) => p.id === userProfile?.position)
  const adherence = Math.min(100, Math.round(((gamification.xp % 500) / 500) * 100))

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-56 flex-col border-r border-border bg-sidebar">
      {/* Wordmark */}
      <div className="flex h-14 flex-shrink-0 items-center gap-2.5 border-b border-sidebar-border px-4">
        <div className="ticked flex h-6 w-6 items-center justify-center border border-primary/40 bg-primary/10">
          <span className="font-mono text-xs font-bold leading-none text-primary">H</span>
        </div>
        <div className="flex flex-col">
          <span className="font-mono text-sm font-semibold uppercase leading-none tracking-[0.2em] text-sidebar-foreground">
            Helix
          </span>
        </div>
        <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-muted-foreground">v2.4</span>
      </div>

      {/* Athlete identity strip */}
      {mode === "patient" && (
        <div className="flex-shrink-0 border-b border-sidebar-border px-4 py-3">
          <p className="mono-label">Athlete Profile</p>
          <p className="mt-1.5 truncate text-xs text-foreground">
            {sport?.label ?? "Sport not set"}
            {position && <span className="text-muted-foreground"> / {position.label}</span>}
          </p>
          <div className="mt-3 flex items-center justify-between">
            <span className="mono-label">Adherence</span>
            <span className="font-mono text-xs text-foreground">{adherence}%</span>
          </div>
          <div className="mt-1.5 h-px w-full bg-border">
            <div className="h-px bg-primary transition-all duration-500" style={{ width: `${adherence}%` }} />
          </div>
          <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            <span>{gamification.currentStreak}d streak</span>
            <span>Cycle {gamification.level}</span>
          </div>
        </div>
      )}

      {/* Mode switch */}
      <div className="flex-shrink-0 border-b border-sidebar-border p-3">
        <div className="flex border border-border">
          <button
            onClick={() => setMode("patient")}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors",
              mode === "patient"
                ? "bg-secondary text-foreground"
                : "text-muted-foreground hover:text-sidebar-foreground",
            )}
          >
            <User className="h-3 w-3" strokeWidth={1.75} />
            Athlete
          </button>
          <button
            onClick={() => setMode("doctor")}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 border-l border-border px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider transition-colors",
              mode === "doctor"
                ? "bg-secondary text-foreground"
                : "text-muted-foreground hover:text-sidebar-foreground",
            )}
          >
            <Stethoscope className="h-3 w-3" strokeWidth={1.75} />
            Staff
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-3">
        {navGroups.map((group) => (
          <div key={group.label} className="mb-4 last:mb-0">
            <p className="mono-label mb-1.5 px-2">{group.label}</p>
            <div className="flex flex-col">
              {group.items.map((item) => {
                const isActive = pathname === item.href
                const NavIcon = item.icon
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "relative flex items-center gap-2.5 px-2 py-1.5 text-[13px] transition-colors",
                      isActive
                        ? "bg-sidebar-accent text-foreground"
                        : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                    )}
                  >
                    {isActive && <span aria-hidden="true" className="absolute left-0 h-4 w-px bg-primary" />}
                    <NavIcon
                      className={cn("h-3.5 w-3.5 flex-shrink-0", isActive ? "text-primary" : "text-muted-foreground")}
                      strokeWidth={1.75}
                    />
                    <span className="truncate">{item.name}</span>
                    {item.attention && !isActive && (
                      <span aria-hidden="true" className="ml-auto h-1.5 w-1.5 flex-shrink-0 bg-accent" />
                    )}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* System status */}
      <div className="flex flex-shrink-0 items-center justify-between border-t border-sidebar-border px-4 py-2">
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          <span aria-hidden="true" className="signal-dot" />
          Synced
        </span>
        <span className="font-mono text-[10px] tabular tracking-wider text-muted-foreground">
          {navGroups.reduce((acc, g) => acc + g.items.length, 0)} modules
        </span>
      </div>

      {/* Account */}
      <div className="flex-shrink-0 border-t border-sidebar-border p-3">
        <div className="flex items-center gap-2.5">
          <Avatar className="h-7 w-7 rounded-none border border-border">
            <AvatarImage src="/doctor-portrait.png" alt="" />
            <AvatarFallback className="rounded-none bg-secondary font-mono text-[10px] text-foreground">
              {userProfile?.name?.charAt(0) || (mode === "doctor" ? "S" : "A")}
            </AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-xs text-sidebar-foreground">
              {userProfile?.name || (mode === "doctor" ? "Dr. Chen" : "Athlete")}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {mode === "doctor" ? "Performance Staff" : "Athlete"}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleLogout}
            aria-label="Sign out"
            className="ml-auto h-7 w-7 flex-shrink-0 rounded-none text-muted-foreground hover:bg-secondary hover:text-destructive"
          >
            <LogOut className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Button>
        </div>
      </div>
    </aside>
  )
}
