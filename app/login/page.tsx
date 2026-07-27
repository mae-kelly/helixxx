"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import {
  Dna,
  Eye,
  EyeOff,
  FileText,
  Shield,
  Brain,
  Stethoscope,
  Lock,
  CheckCircle2,
  ArrowRight,
  ChevronDown,
  Sparkles,
  FlaskConical,
  Activity,
  Pill,
  BookOpen,
  Trophy,
  Building2,
  Server,
  Key,
  AlertTriangle,
  Download,
} from "lucide-react"

// Sample Report Component
function SampleReportPreview() {
  return (
    <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
      {/* Report Header */}
      <div className="glass-card rounded-xl p-6 border border-primary/30">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <Dna className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-bold text-lg">HELIX Performance Report</h3>
              <p className="text-sm text-muted-foreground">Collegiate Soccer &middot; Midfielder &middot; Preseason</p>
            </div>
          </div>
          <Badge className="bg-success/20 text-success border-success/30">Sample</Badge>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-3 rounded-lg bg-card/50">
            <p className="text-2xl font-bold text-primary">47</p>
            <p className="text-xs text-muted-foreground">Biomarkers Analyzed</p>
          </div>
          <div className="p-3 rounded-lg bg-card/50">
            <p className="text-2xl font-bold text-accent">12</p>
            <p className="text-xs text-muted-foreground">Genetic Variants</p>
          </div>
          <div className="p-3 rounded-lg bg-card/50">
            <p className="text-2xl font-bold text-success">31</p>
            <p className="text-xs text-muted-foreground">Citations</p>
          </div>
        </div>
      </div>

      {/* Why this panel */}
      <div className="glass-card rounded-xl p-6 border border-accent/30">
        <h4 className="font-semibold mb-3 flex items-center gap-2">
          <Trophy className="w-4 h-4 text-accent" />
          Why This Athlete Got This Panel
        </h4>
        <p className="text-sm text-muted-foreground mb-3">
          Midfielders cover more ground than any position on the pitch. That aerobic load drives iron turnover and energy
          availability risk, so the system ordered an extended iron panel and a hormone screen that a striker would not
          automatically receive.
        </p>
        <div className="flex flex-wrap gap-2">
          {["Extended Iron Panel", "Energy Availability", "VO2 + Repeat Sprint", "Performance Genomics"].map((p) => (
            <Badge key={p} variant="outline" className="bg-accent/10 text-accent border-accent/30">
              {p}
            </Badge>
          ))}
        </div>
      </div>

      {/* Genetic Findings */}
      <div className="glass-card rounded-xl p-6">
        <h4 className="font-semibold mb-4 flex items-center gap-2">
          <Dna className="w-4 h-4 text-accent" />
          Key Genetic Findings
        </h4>
        <div className="space-y-3">
          {[
            {
              gene: "ACTN3",
              status: "CT",
              impact: "Mixed fiber type — responds to both sprint and threshold work, prioritize neither exclusively",
              color: "primary",
            },
            {
              gene: "IL-6",
              status: "GG",
              impact: "Elevated inflammatory response — extend recovery to 48-72h after high-intensity sessions",
              color: "warning",
            },
            {
              gene: "CYP1A2",
              status: "Slow metabolizer",
              impact: "Cap caffeine at 100mg and take it before 10am or it costs you the next night's sleep",
              color: "warning",
            },
            {
              gene: "COL5A1",
              status: "TT",
              impact: "Higher soft tissue injury risk — mandatory eccentric hamstring protocol, slower load ramps",
              color: "destructive",
            },
            {
              gene: "MTHFR C677T",
              status: "Heterozygous",
              impact: "Reduced folate metabolism — methylfolate over folic acid",
              color: "warning",
            },
          ].map((finding) => (
            <div key={finding.gene} className="p-3 rounded-lg bg-card/50 border border-border">
              <div className="flex items-center justify-between mb-1">
                <span className="font-medium text-sm">{finding.gene}</span>
                <Badge variant="outline" className={`text-${finding.color} border-${finding.color}/30`}>
                  {finding.status}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">{finding.impact}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Nutrition Section */}
      <div className="glass-card rounded-xl p-6">
        <h4 className="font-semibold mb-4 flex items-center gap-2">
          <FlaskConical className="w-4 h-4 text-success" />
          Fueling Plan
        </h4>
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3 mb-2">
            <div className="p-3 rounded-lg bg-card/50 text-center">
              <p className="text-lg font-bold text-primary">3,850</p>
              <p className="text-xs text-muted-foreground">kcal training day</p>
            </div>
            <div className="p-3 rounded-lg bg-card/50 text-center">
              <p className="text-lg font-bold text-accent">7.2g/kg</p>
              <p className="text-xs text-muted-foreground">Carbohydrate</p>
            </div>
            <div className="p-3 rounded-lg bg-card/50 text-center">
              <p className="text-lg font-bold text-success">1.9g/kg</p>
              <p className="text-xs text-muted-foreground">Protein</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-success mb-2">Prioritize</p>
            <div className="flex flex-wrap gap-2">
              {["Red meat 3x/wk", "Vitamin C with iron", "Beetroot pre-match", "Tart cherry", "Oily fish", "Dairy at night"].map((food) => (
                <Badge key={food} variant="outline" className="bg-success/10 text-success border-success/30">
                  {food}
                </Badge>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-destructive mb-2">Avoid / Time Away From Training</p>
            <div className="flex flex-wrap gap-2">
              {["Coffee with meals", "Calcium near iron", "NSAIDs post-session", "Alcohol", "High fiber pre-match"].map((food) => (
                <Badge
                  key={food}
                  variant="outline"
                  className="bg-destructive/10 text-destructive border-destructive/30"
                >
                  {food}
                </Badge>
              ))}
            </div>
          </div>
          <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
            <p className="text-xs text-muted-foreground">
              <span className="text-primary font-medium">Why these recommendations?</span> Your ferritin is 18 ng/mL with
              transferrin saturation at 14 percent, which is well below the threshold associated with impaired endurance
              performance. Coffee and calcium block non-heme iron absorption, so they are timed away from iron intake.
              NSAIDs are removed post-session because they blunt the adaptive inflammatory signal you are training for.{" "}
              <span className="text-accent">4 citations</span>
            </p>
            <p className="text-xs text-muted-foreground mt-2 pt-2 border-t border-primary/20">
              <span className="text-muted-foreground/70">
                Clénin et al., Swiss Sports Med 2015 &middot; Burden et al., BJSM 2015 &middot; Lisse et al., Ann Intern
                Med 2003
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Supplement Protocol */}
      <div className="glass-card rounded-xl p-6">
        <h4 className="font-semibold mb-4 flex items-center gap-2">
          <Pill className="w-4 h-4 text-accent" />
          Supplement Protocol
        </h4>
        <div className="space-y-3">
          {[
            {
              name: "Ferrous bisglycinate",
              dose: "50mg",
              timing: "Alt. days, empty stomach",
              reason: "Ferritin 18 ng/mL — alternate-day dosing absorbs better than daily",
            },
            {
              name: "Creatine monohydrate",
              dose: "5g",
              timing: "Any time, daily",
              reason: "Repeat-sprint output and cognitive resilience under fatigue",
            },
            { name: "Vitamin D3 + K2", dose: "4000 IU / 100mcg", timing: "Morning", reason: "Serum D 28 ng/mL" },
            {
              name: "Beta-alanine",
              dose: "4g split",
              timing: "With meals",
              reason: "Buffering capacity for high lactate positional demand",
            },
            {
              name: "Magnesium glycinate",
              dose: "400mg",
              timing: "Evening",
              reason: "Sleep depth and muscle relaxation",
            },
            { name: "Methylfolate", dose: "800mcg", timing: "Morning", reason: "MTHFR C677T heterozygous" },
          ].map((supp) => (
            <div key={supp.name} className="flex items-center justify-between p-3 rounded-lg bg-card/50">
              <div>
                <p className="font-medium text-sm">{supp.name}</p>
                <p className="text-xs text-muted-foreground">{supp.reason}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-primary">{supp.dose}</p>
                <p className="text-xs text-muted-foreground">{supp.timing}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Exercise & Recovery */}
      <div className="glass-card rounded-xl p-6">
        <h4 className="font-semibold mb-4 flex items-center gap-2">
          <Activity className="w-4 h-4 text-primary" />
          Training, Sleep & Recovery
        </h4>
        <div className="p-4 rounded-lg bg-warning/10 border border-warning/20 mb-4">
          <p className="text-sm font-medium text-warning flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            Extended Recovery Window Required
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Your IL-6 GG genotype and post-session CK of 480 U/L both point to slower clearance. Allow 48-72 hours
            between maximal sessions, and pair COL5A1 TT status with a non-negotiable eccentric hamstring protocol.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="p-3 rounded-lg bg-card/50 text-center">
            <p className="text-lg font-bold text-primary">2x</p>
            <p className="text-xs text-muted-foreground">Max-intensity sessions/week</p>
          </div>
          <div className="p-3 rounded-lg bg-card/50 text-center">
            <p className="text-lg font-bold text-accent">8.9h</p>
            <p className="text-xs text-muted-foreground">Sleep target in-season</p>
          </div>
          <div className="p-3 rounded-lg bg-card/50 text-center">
            <p className="text-lg font-bold text-success">2x</p>
            <p className="text-xs text-muted-foreground">Eccentric hamstring/week</p>
          </div>
          <div className="p-3 rounded-lg bg-card/50 text-center">
            <p className="text-lg font-bold text-primary">10am</p>
            <p className="text-xs text-muted-foreground">Caffeine cutoff</p>
          </div>
        </div>
        <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
          <p className="text-xs text-muted-foreground">
            <span className="text-accent font-medium">The less obvious stuff:</span> your chronotype and CYP1A2 status
            mean the 6am lift is costing you more than it returns. Moving it to 3pm aligns with your peak core
            temperature window.
          </p>
        </div>
      </div>

      {/* Evidence chain */}
      <div className="glass-card rounded-xl p-4 border-2 border-success/30 bg-success/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-5 h-5 text-success" />
          </div>
          <div>
            <p className="font-medium text-sm text-success">31 of 31 recommendations cited</p>
            <p className="text-xs text-muted-foreground">
              Every line traces to peer-reviewed evidence. Share it with your performance staff.
            </p>
          </div>
          <CheckCircle2 className="w-6 h-6 text-success ml-auto flex-shrink-0" />
        </div>
      </div>

      <Button variant="outline" className="w-full bg-transparent" disabled>
        <Download className="w-4 h-4 mr-2" />
        Download Full PDF (Available after signup)
      </Button>
    </div>
  )
}

// How AI Works Component
function HowAIWorks() {
  return (
    <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 border border-accent/40 bg-accent/10 mb-4">
          <Brain className="w-8 h-8 text-accent" />
        </div>
        <h3 className="text-xl font-bold">From Your Sport to Your Plan</h3>
        <p className="text-sm text-muted-foreground mt-2">Every recommendation has a clear evidence chain</p>
      </div>

      {/* Step by Step Process */}
      <div className="space-y-4">
        {[
          {
            step: 1,
            title: "Athlete Profile",
            icon: Trophy,
            description: "You enter your sport, position or event, competition level, and what you are chasing.",
            details:
              "This is the input that everything downstream depends on. A midfielder and a goalkeeper diverge here.",
          },
          {
            step: 2,
            title: "Panel Selection",
            icon: FlaskConical,
            description: "The system selects which labs and genetic panels are actually worth running for you.",
            details:
              "Offensive line gets advanced cardiometabolic and sleep apnea screening. Distance runners get extended iron and energy availability. Nobody pays for markers that don't inform their plan.",
          },
          {
            step: 3,
            title: "Vendor Routing",
            icon: Building2,
            description: "We route you to existing lab and genetic vendors instead of building our own hardware.",
            details:
              "Quest, LabCorp, Nebula, Diagnostic Solutions, and local performance labs. Keeping infrastructure out of the product is what keeps the cost down.",
          },
          {
            step: 4,
            title: "Results Integration",
            icon: Dna,
            description: "Blood markers and genetic variants are interpreted together against athletic ranges.",
            details:
              "Clinically 'normal' ferritin of 18 ng/mL is a performance problem for an endurance athlete. Population ranges are the wrong ruler.",
          },
          {
            step: 5,
            title: "Evidence Matching",
            icon: BookOpen,
            description: "Each finding is matched against sports science and clinical literature before it becomes advice.",
            details:
              "No human can hold all the research in their head. Software can, and it cites the specific paper behind every line.",
          },
          {
            step: 6,
            title: "Your Plan",
            icon: Sparkles,
            description: "Nutrition, sleep, recovery, supplements, training constraints, and the less obvious stuff.",
            details:
              "Exportable and built to be handed to your coach, dietitian, or athletic trainer. This augments your staff rather than replacing them.",
          },
        ].map((item) => (
          <div key={item.step} className="panel border-l-2 border-l-primary/40 p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center border border-border bg-secondary">
                <item.icon className="h-4 w-4 text-primary" strokeWidth={1.75} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="mono-label text-primary">{String(item.step).padStart(2, "0")}</span>
                  <h4 className="text-sm font-medium tracking-tight text-foreground">{item.title}</h4>
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">{item.description}</p>
                <p className="mt-2 border-t border-border/60 pt-2 text-xs leading-relaxed text-muted-foreground/70">
                  {item.details}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Limitations */}
      <div className="glass-card rounded-xl p-4 border border-warning/30 bg-warning/5">
        <h4 className="font-semibold mb-2 flex items-center gap-2 text-warning">
          <AlertTriangle className="w-4 h-4" />
          What This Is Not
        </h4>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
            Not a replacement for your coach, dietitian, or performance staff
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
            Not a diagnostic tool — clinically abnormal results are flagged for a physician
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
            Not a black box — you can see exactly why each recommendation was made
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
            Not a supplement store — we sell nothing we recommend
          </li>
        </ul>
      </div>
    </div>
  )
}

// Privacy & Rights Component
function PrivacyRights() {
  return (
    <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-12 h-12 border border-success/40 bg-success/10 mb-4">
          <Shield className="w-8 h-8 text-success" />
        </div>
        <h3 className="text-xl font-bold">Your Data, Your Rights</h3>
        <p className="text-sm text-muted-foreground mt-2">We believe in radical transparency about your health data</p>
      </div>

      {/* Core Rights */}
      <div className="glass-card rounded-xl p-6 border-2 border-success/30">
        <h4 className="font-semibold mb-4 text-success">Your Fundamental Rights</h4>
        <div className="space-y-3">
          {[
            { right: "Right to Access", desc: "Download all your data anytime in standard formats (PDF, JSON, CSV)" },
            { right: "Right to Deletion", desc: "Request complete deletion of your data within 30 days" },
            { right: "Right to Portability", desc: "Transfer your data to another provider easily" },
            { right: "Right to Explanation", desc: "Know exactly why any recommendation was made" },
            { right: "Right to Opt-Out", desc: "Decline AI training use of your data while keeping full service" },
            { right: "Right to Human Review", desc: "Request human review of any AI-generated recommendation" },
          ].map((item) => (
            <div key={item.right} className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium text-sm">{item.right}</p>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security Measures */}
      <div className="glass-card rounded-xl p-6">
        <h4 className="font-semibold mb-4 flex items-center gap-2">
          <Lock className="w-4 h-4 text-primary" />
          Security & Encryption
        </h4>
        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: Key, label: "AES-256 Encryption", desc: "Military-grade at rest" },
            { icon: Server, label: "SOC 2 Type II", desc: "Audited annually" },
            { icon: Shield, label: "HIPAA Compliant", desc: "Healthcare standard" },
            { icon: Lock, label: "Zero-Knowledge", desc: "We can't read your data" },
          ].map((item) => (
            <div key={item.label} className="p-3 rounded-lg bg-card/50 text-center">
              <item.icon className="w-5 h-5 text-primary mx-auto mb-2" />
              <p className="text-xs font-medium">{item.label}</p>
              <p className="text-xs text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* What We Never Do */}
      <div className="glass-card rounded-xl p-6 border border-destructive/30 bg-destructive/5">
        <h4 className="font-semibold mb-4 text-destructive">What We NEVER Do</h4>
        <ul className="space-y-2 text-sm">
          {[
            "Sell your data to third parties",
            "Share with insurance companies without explicit consent",
            "Use your data for advertising",
            "Store data longer than necessary",
            "Make decisions without doctor oversight",
          ].map((item) => (
            <li key={item} className="flex items-center gap-2 text-muted-foreground">
              <div className="w-2 h-2 rounded-full bg-destructive" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Certifications */}
      <div className="glass-card rounded-xl p-4">
        <h4 className="font-semibold mb-3 text-sm">Certifications & Compliance</h4>
        <div className="flex flex-wrap gap-2">
          {["HIPAA", "SOC 2", "GDPR", "CCPA", "ISO 27001"].map((cert) => (
            <Badge key={cert} variant="outline" className="bg-primary/10 text-primary border-primary/30">
              {cert}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function LoginPage() {
  const router = useRouter()
  const { setAuthenticated } = useAppStore()
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [name, setName] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [waitlistEmail, setWaitlistEmail] = useState("")
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false)
  const [showWaitlist, setShowWaitlist] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setAuthenticated(true)
    router.push("/onboarding")
  }

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setWaitlistSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Static engineering grid — no motion, no bloom */}
      <div aria-hidden="true" className="absolute inset-0 grid-bg opacity-60" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 30% 40%, transparent 0%, oklch(0.145 0.004 240 / 0.85) 100%)",
        }}
      />

      <div className="relative z-10 min-h-screen flex flex-col lg:flex-row">
        {/* Left Side - Value Proposition & Preview */}
        <div className="flex-1 p-6 lg:p-12 flex flex-col justify-center">
          <div className="max-w-xl mx-auto lg:mx-0">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-10">
              <div className="ticked flex h-9 w-9 items-center justify-center border border-primary/40 bg-primary/10">
                <Dna className="w-4 h-4 text-primary" strokeWidth={1.75} />
              </div>
              <div>
                <h1 className="font-mono text-lg font-semibold uppercase tracking-[0.24em] text-foreground leading-none">
                  Helix
                </h1>
                <p className="mono-label mt-1.5">Precision Performance Systems</p>
              </div>
            </div>

            {/* Main headline */}
            <h2 className="text-4xl lg:text-[2.75rem] font-medium mb-5 leading-[1.1] tracking-tight text-balance">
              Most of performance isn&apos;t practice.
              <span className="block text-muted-foreground">Train for your biology.</span>
            </h2>
            <p className="text-base text-muted-foreground mb-6 leading-relaxed text-pretty">
              Nutrition, sleep, recovery, and genetics decide more than your training block does. Helix selects testing
              based on your sport and position, then builds a cited plan from your actual results.
            </p>
            <div className="border-l border-primary pl-4 mb-8">
              <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                A ferritin of 18 ng/mL clears a standard reference range and still costs an endurance athlete a
                training block. Population averages are the wrong ruler for people operating at the edge of their
                physiology.
              </p>
            </div>

            {/* Preview Buttons */}
            <div className="flex flex-wrap gap-3 mb-8">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="glass-card border-primary/30 hover:bg-primary/10 hover:border-primary gap-2 bg-transparent"
                  >
                    <FileText className="w-4 h-4" />
                    See a Sample Plan
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl bg-card border-border">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <FileText className="w-5 h-5 text-primary" />
                      Sample Performance Plan
                    </DialogTitle>
                  </DialogHeader>
                  <SampleReportPreview />
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="glass-card border-accent/30 hover:bg-accent/10 hover:border-accent gap-2 bg-transparent"
                  >
                    <Brain className="w-4 h-4" />
                    How It Works
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl bg-card border-border">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <Brain className="w-5 h-5 text-accent" />
                      How Helix Works
                    </DialogTitle>
                  </DialogHeader>
                  <HowAIWorks />
                </DialogContent>
              </Dialog>

              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    className="glass-card border-success/30 hover:bg-success/10 hover:border-success gap-2 bg-transparent"
                  >
                    <Shield className="w-4 h-4" />
                    Your Rights & Privacy
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl bg-card border-border">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <Shield className="w-5 h-5 text-success" />
                      Your Data Rights & Privacy
                    </DialogTitle>
                  </DialogHeader>
                  <PrivacyRights />
                </DialogContent>
              </Dialog>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-border mb-8">
              {[
                { icon: Trophy, label: "Sport-Specific", sublabel: "Panels by position" },
                { icon: Building2, label: "Existing Vendors", sublabel: "No hardware, lower cost" },
                { icon: BookOpen, label: "Every Claim Cited", sublabel: "Peer-reviewed only" },
                { icon: Stethoscope, label: "Staff-Compatible", sublabel: "Augments, not replaces" },
              ].map((item) => (
                <div key={item.label} className="border-b border-r border-border bg-card/40 p-4">
                  <item.icon className="w-4 h-4 text-primary mb-3" strokeWidth={1.75} />
                  <p className="text-[13px] font-medium text-foreground leading-tight">{item.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground leading-snug">{item.sublabel}</p>
                </div>
              ))}
            </div>

            {/* Waitlist CTA (for non-logged in visitors) */}
            {!showWaitlist ? (
              <button
                onClick={() => setShowWaitlist(true)}
                className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
              >
                Not ready to sign up? <span className="text-primary underline">Join the waitlist</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            ) : (
              <div className="glass-card rounded-xl p-4 border border-primary/30">
                {waitlistSubmitted ? (
                  <div className="text-center py-2">
                    <CheckCircle2 className="w-8 h-8 text-success mx-auto mb-2" />
                    <p className="font-medium">You are on the waitlist!</p>
                    <p className="text-sm text-muted-foreground">We will notify you when spots open up.</p>
                  </div>
                ) : (
                  <form onSubmit={handleWaitlistSubmit} className="flex gap-2">
                    <Input
                      type="email"
                      placeholder="Enter your email for early access"
                      value={waitlistEmail}
                      onChange={(e) => setWaitlistEmail(e.target.value)}
                      className="flex-1 bg-input border-border"
                      required
                    />
                    <Button type="submit" className="bg-primary hover:bg-primary/90">
                      Join Waitlist
                    </Button>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-[440px] p-6 lg:p-12 flex items-center justify-center bg-background/80 border-l border-border">
          <div className="w-full max-w-sm">
            <div className="border border-border bg-card p-7">
              <p className="mono-label mb-5">Access</p>
              <div className="flex mb-6 border border-border">
                <button
                  type="button"
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-2 px-4 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    isLogin ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-2 px-4 border-l border-border font-mono text-[11px] uppercase tracking-wider transition-colors ${
                    !isLogin ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-sm text-muted-foreground">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Smith"
                      className="bg-input border-border focus:border-primary focus:ring-primary/20 h-12"
                      required={!isLogin}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm text-muted-foreground">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="bg-input border-border focus:border-primary focus:ring-primary/20 h-12"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm text-muted-foreground">
                    Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="bg-input border-border focus:border-primary focus:ring-primary/20 h-12 pr-12"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {isLogin && (
                  <div className="flex justify-end">
                    <button type="button" className="text-sm text-primary hover:underline">
                      Forgot password?
                    </button>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-medium tracking-tight transition-colors"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-3.5 h-3.5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                      <span>Authenticating</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span>{isLogin ? "Sign In" : "Create Account"}</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </div>
                  )}
                </Button>
              </form>

              {/* Sign up benefits */}
              {!isLogin && (
                <div className="mt-6 pt-6 border-t border-border space-y-2">
                  <p className="text-xs text-muted-foreground font-medium mb-3">What you will get:</p>
                  {[
                    "Testing selected for your sport and position",
                    "Routed to labs you already have access to",
                    "Nutrition, sleep, recovery, and supplement plan",
                    "Every recommendation cited and exportable",
                  ].map((benefit) => (
                    <div key={benefit} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="w-3 h-3 text-success flex-shrink-0" />
                      {benefit}
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-center text-xs text-muted-foreground">
                  By continuing, you agree to our{" "}
                  <button type="button" className="text-primary hover:underline">
                    Terms of Service
                  </button>{" "}
                  and{" "}
                  <button type="button" className="text-primary hover:underline">
                    Privacy Policy
                  </button>
                </p>
              </div>
            </div>

            {/* Doctor oversight badge */}
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <BookOpen className="w-4 h-4 text-success" />
              <span>Every recommendation evidence-based and cited</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
