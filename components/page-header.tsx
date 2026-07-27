import type React from "react"

interface PageHeaderProps {
  title: string
  description?: string
  /** Optional uppercase eyebrow, e.g. a section or module name */
  eyebrow?: string
  children?: React.ReactNode
}

export function PageHeader({ title, description, eyebrow, children }: PageHeaderProps) {
  return (
    <div className="relative border-b border-border pb-5">
      {/* Hairline tick that anchors the header to the grid */}
      <span aria-hidden="true" className="absolute -bottom-px left-0 h-px w-10 bg-primary" />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          {eyebrow && (
            <p className="mono-label mb-2 flex items-center gap-2">
              <span aria-hidden="true" className="h-2.5 w-px bg-primary" />
              {eyebrow}
            </p>
          )}
          <h1 className="text-xl font-medium tracking-tighter text-foreground">{title}</h1>
          {description && (
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</p>
          )}
        </div>
        {children && <div className="flex flex-shrink-0 items-center gap-2">{children}</div>}
      </div>
    </div>
  )
}
