import { cn } from "@/lib/utils"
import { ArrowDown, ArrowUp, type LucideIcon } from "lucide-react"

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon?: LucideIcon
  trend?: "up" | "down" | "neutral"
  trendValue?: string
  variant?: "default" | "success" | "warning" | "destructive"
}

const valueTone: Record<string, string> = {
  default: "text-foreground",
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive",
}

const railTone: Record<string, string> = {
  default: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
}

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendValue,
  variant = "default",
}: StatCardProps) {
  return (
    <div className="group relative overflow-hidden border border-border bg-card transition-colors hover:border-muted-foreground/30">
      {/* Status rail — carries the semantic color so the surface stays neutral */}
      <span aria-hidden="true" className={cn("absolute left-0 top-0 h-full w-px", railTone[variant])} />

      <div className="p-4 pl-5">
        <div className="flex items-start justify-between gap-3">
          <p className="mono-label">{title}</p>
          {Icon && <Icon className="h-3.5 w-3.5 flex-shrink-0 text-muted-foreground" strokeWidth={1.75} />}
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <span className={cn("text-[1.75rem] font-medium tabular leading-none tracking-tighter", valueTone[variant])}>
            {value}
          </span>
          {trendValue && (
            <span
              className={cn(
                "flex items-center gap-0.5 font-mono text-xs",
                trend === "up" && "text-success",
                trend === "down" && "text-destructive",
                trend === "neutral" && "text-muted-foreground",
              )}
            >
              {trend === "up" && <ArrowUp className="h-3 w-3" strokeWidth={2} />}
              {trend === "down" && <ArrowDown className="h-3 w-3" strokeWidth={2} />}
              {trendValue}
            </span>
          )}
        </div>

        {subtitle && (
          <p className="mt-3 border-t border-border/60 pt-2 text-xs leading-relaxed text-muted-foreground">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}
