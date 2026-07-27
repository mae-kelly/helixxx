import type React from "react"
import { Sidebar } from "@/components/sidebar"

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="pl-56">
        <div className="mx-auto max-w-[1400px] px-6 py-7 lg:px-8">{children}</div>
      </main>
    </div>
  )
}
