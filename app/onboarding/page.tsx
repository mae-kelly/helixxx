"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAppStore, type UserProfile } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Dumbbell,
  Apple,
  Moon,
  Pill,
  Heart,
  Target,
  Clock,
  Sparkles,
  User,
  Stethoscope,
  Trophy,
  Medal,
  TrendingUp,
  FlaskConical,
  Dna as DnaIcon,
  Activity,
  Microscope,
  Building2,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { SPORTS, COMPETITION_LEVELS, PERFORMANCE_GOALS, getRecommendedPanels, getPosition } from "@/lib/sports"

const STEPS = [
  { id: "role", title: "Your Role", icon: User },
  { id: "sport", title: "Your Sport", icon: Trophy },
  { id: "position", title: "Position", icon: Target },
  { id: "level", title: "Level", icon: Medal },
  { id: "goals", title: "Performance Goals", icon: TrendingUp },
  { id: "fitness", title: "Training Load", icon: Dumbbell },
  { id: "nutrition", title: "Nutrition", icon: Apple },
  { id: "sleep", title: "Sleep", icon: Moon },
  { id: "supplements", title: "Supplements", icon: Pill },
  { id: "conditions", title: "Health History", icon: Heart },
  { id: "motivation", title: "Motivation", icon: Sparkles },
  { id: "timeline", title: "Timeline", icon: Clock },
  { id: "panel", title: "Your Panel", icon: FlaskConical },
]

const FITNESS_LEVELS = [
  { id: "offseason", label: "Off-Season", desc: "Base building, low competitive load", color: "primary" },
  { id: "preseason", label: "Pre-Season", desc: "Ramping volume and intensity", color: "warning" },
  { id: "in-season", label: "In-Season", desc: "Competing weekly, managing fatigue", color: "success" },
  { id: "peaking", label: "Peaking / Taper", desc: "Targeting a specific event", color: "accent" },
  { id: "returning", label: "Returning From Injury", desc: "Rebuilding capacity carefully", color: "destructive" },
]

const DIETARY_PREFS = [
  "No restrictions",
  "Vegetarian",
  "Vegan",
  "Pescatarian",
  "Keto",
  "Paleo",
  "Mediterranean",
  "Low-carb",
  "Gluten-free",
  "Dairy-free",
  "Halal",
  "Kosher",
]

const SUPPLEMENTS = [
  "Multivitamin",
  "Vitamin D",
  "Omega-3",
  "Magnesium",
  "Probiotics",
  "B-Complex",
  "Vitamin C",
  "Zinc",
  "Iron",
  "Creatine",
  "Protein Powder",
  "Collagen",
  "Ashwagandha",
  "None",
]

const CONDITIONS = [
  "None",
  "Recurrent soft tissue injury",
  "Stress fracture history",
  "Concussion history",
  "Anemia / low iron",
  "Exercise-induced GI distress",
  "Chronic joint pain",
  "Asthma / EIB",
  "Unexplained performance plateau",
  "Frequent illness in season",
  "Sleep disorder",
  "Disordered eating history",
  "Thyroid issues",
  "Autoimmune condition",
  "High blood pressure",
  "Allergies",
]

const TIMELINES = [
  { id: "1-month", label: "Next 4 Weeks", desc: "An event is close, fix the fixable" },
  { id: "3-months", label: "This Season", desc: "Correct deficiencies and hold form" },
  { id: "6-months", label: "Next Season", desc: "Full off-season rebuild" },
  { id: "12-months", label: "A Full Year", desc: "Multi-cycle progression with retesting" },
  { id: "ongoing", label: "Career-Long", desc: "Continuous testing and adjustment" },
]

export default function OnboardingPage() {
  const router = useRouter()
  const { setOnboardingComplete, setUserProfile, setMode } = useAppStore()
  const [currentStep, setCurrentStep] = useState(0)
  const [isCompleting, setIsCompleting] = useState(false)

  const [formData, setFormData] = useState({
    name: "",
    role: "" as "doctor" | "patient" | "",
    sport: "",
    position: "",
    competitionLevel: "",
    goals: [] as string[],
    fitnessLevel: "",
    dietaryPreferences: [] as string[],
    sleepGoal: 8,
    supplements: [] as string[],
    healthConditions: [] as string[],
    motivation: "",
    timeline: "",
  })

  const toggleSelection = (
    field: "goals" | "dietaryPreferences" | "supplements" | "healthConditions",
    value: string,
  ) => {
    setFormData((prev) => {
      const current = prev[field]
      if (current.includes(value)) {
        return { ...prev, [field]: current.filter((v) => v !== value) }
      }
      return { ...prev, [field]: [...current, value] }
    })
  }

  const canProceed = () => {
    switch (STEPS[currentStep].id) {
      case "role":
        return formData.role !== ""
      case "sport":
        return formData.sport !== ""
      case "position":
        return formData.position !== ""
      case "level":
        return formData.competitionLevel !== ""
      case "goals":
        return formData.goals.length > 0
      case "fitness":
        return formData.fitnessLevel !== ""
      case "nutrition":
        return formData.dietaryPreferences.length > 0
      case "sleep":
        return formData.sleepGoal > 0
      case "supplements":
        return formData.supplements.length > 0
      case "conditions":
        return formData.healthConditions.length > 0
      case "motivation":
        return formData.motivation.length > 10
      case "timeline":
        return formData.timeline !== ""
      default:
        return true
    }
  }

  const handleComplete = async () => {
    setIsCompleting(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const profile: UserProfile = {
      name: formData.name || "User",
      email: "user@example.com",
      role: formData.role as "doctor" | "patient",
      sport: formData.sport,
      position: formData.position,
      competitionLevel: formData.competitionLevel,
      performanceGoals: formData.goals,
      goals: formData.goals,
      fitnessLevel: formData.fitnessLevel,
      dietaryPreferences: formData.dietaryPreferences,
      sleepGoal: formData.sleepGoal,
      supplements: formData.supplements,
      healthConditions: formData.healthConditions,
      motivation: formData.motivation,
      timeline: formData.timeline,
    }

    setUserProfile(profile)
    setMode(formData.role as "doctor" | "patient")
    setOnboardingComplete(true)

    router.push(formData.role === "doctor" ? "/doctor" : "/patient")
  }

  const renderStepContent = () => {
    switch (STEPS[currentStep].id) {
      case "role":
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Welcome to Helix</h2>
              <p className="text-muted-foreground">Let us know how you will be using the platform</p>
            </div>

            <div className="p-3 rounded-lg bg-secondary/40 border border-border">
              <p className="text-xs text-muted-foreground leading-relaxed">
                The next few questions determine which labs and genetic panels the system actually orders for you.
              </p>
            </div>

            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground">Your Name</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Enter your name"
                className="bg-input border-border h-12"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6">
              <button
                type="button"
                onClick={() => setFormData((prev) => ({ ...prev, role: "doctor" }))}
                className={cn(
                  "p-6 rounded-xl border-2 transition-all text-left",
                  formData.role === "doctor"
                    ? "border-primary bg-primary/10 neon-glow-cyan"
                    : "border-border bg-card hover:border-primary/50",
                )}
              >
                <Stethoscope
                  className={cn("w-8 h-8 mb-3", formData.role === "doctor" ? "text-primary" : "text-muted-foreground")}
                />
                <h3 className="font-semibold text-foreground">Performance Staff</h3>
                <p className="text-sm text-muted-foreground mt-1">Manage athletes, review labs, approve plans</p>
              </button>

              <button
                type="button"
                onClick={() => setFormData((prev) => ({ ...prev, role: "patient" }))}
                className={cn(
                  "p-6 rounded-xl border-2 transition-all text-left",
                  formData.role === "patient"
                    ? "border-accent bg-accent/10 neon-glow-magenta"
                    : "border-border bg-card hover:border-accent/50",
                )}
              >
                <User
                  className={cn("w-8 h-8 mb-3", formData.role === "patient" ? "text-accent" : "text-muted-foreground")}
                />
                <h3 className="font-semibold text-foreground">Athlete</h3>
                <p className="text-sm text-muted-foreground mt-1">Get tested, get a plan, get faster</p>
              </button>
            </div>
          </div>
        )

      case "sport":
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">What do you compete in?</h2>
              <p className="text-muted-foreground">
                Your sport determines which panels get ordered. Generic testing gives generic answers.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {SPORTS.map((sport) => (
                <button
                  key={sport.id}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, sport: sport.id, position: "" }))}
                  className={cn(
                    "p-4 rounded-xl border transition-all text-left",
                    formData.sport === sport.id
                      ? "border-primary bg-primary/10 neon-glow-cyan"
                      : "border-border bg-card hover:border-primary/50",
                  )}
                >
                  <Trophy
                    className={cn(
                      "w-5 h-5 mb-2",
                      formData.sport === sport.id ? "text-primary" : "text-muted-foreground",
                    )}
                  />
                  <span className="text-sm font-medium text-foreground block">{sport.label}</span>
                  <span className="text-xs text-muted-foreground capitalize">{sport.category}</span>
                </button>
              ))}
            </div>
          </div>
        )

      case "position":
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-medium tracking-tight text-foreground mb-2">Position or event</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Position determines the physiological demand profile, and the demand profile determines which panels
                are worth running.
              </p>
            </div>

            <div className="space-y-3">
              {SPORTS.find((s) => s.id === formData.sport)?.positions.map((position) => (
                <button
                  key={position.id}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, position: position.id }))}
                  className={cn(
                    "w-full p-4 rounded-xl border transition-all text-left",
                    formData.position === position.id
                      ? "border-accent bg-accent/10 neon-glow-magenta"
                      : "border-border bg-card hover:border-accent/50",
                  )}
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <span className="font-medium text-foreground">{position.label}</span>
                    {formData.position === position.id && <Check className="w-4 h-4 text-accent flex-shrink-0" />}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {position.demands.map((demand) => (
                      <span
                        key={demand}
                        className="text-xs px-2 py-1 rounded-md bg-secondary/60 text-muted-foreground border border-border"
                      >
                        {demand}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )

      case "level":
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">What level are you competing at?</h2>
              <p className="text-muted-foreground">This sets how aggressive your testing cadence should be.</p>
            </div>

            <div className="space-y-3">
              {COMPETITION_LEVELS.map((level) => (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, competitionLevel: level.id }))}
                  className={cn(
                    "w-full p-4 rounded-xl border transition-all text-left flex items-center gap-4",
                    formData.competitionLevel === level.id
                      ? "border-primary bg-primary/10 neon-glow-cyan"
                      : "border-border bg-card hover:border-primary/50",
                  )}
                >
                  <Medal
                    className={cn(
                      "w-5 h-5 flex-shrink-0",
                      formData.competitionLevel === level.id ? "text-primary" : "text-muted-foreground",
                    )}
                  />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{level.label}</p>
                    <p className="text-sm text-muted-foreground">{level.desc}</p>
                  </div>
                  {formData.competitionLevel === level.id && <Check className="w-4 h-4 text-primary flex-shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        )

      case "goals":
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">What are you trying to achieve?</h2>
              <p className="text-muted-foreground">Select everything that matters. This weights your entire plan.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {PERFORMANCE_GOALS.map((goal) => (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => toggleSelection("goals", goal.id)}
                  className={cn(
                    "p-4 rounded-xl border transition-all text-left flex items-center gap-2",
                    formData.goals.includes(goal.id)
                      ? "border-primary bg-primary/10 neon-glow-cyan"
                      : "border-border bg-card hover:border-primary/50",
                  )}
                >
                  <TrendingUp
                    className={cn(
                      "w-4 h-4 flex-shrink-0",
                      formData.goals.includes(goal.id) ? "text-primary" : "text-muted-foreground",
                    )}
                  />
                  <span className="text-sm font-medium text-foreground">{goal.label}</span>
                </button>
              ))}
            </div>

            {formData.goals.length > 0 && (
              <p className="text-center text-sm text-primary">
                {formData.goals.length} goal{formData.goals.length > 1 ? "s" : ""} selected
              </p>
            )}
          </div>
        )

      case "fitness":
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Where are you in your season?</h2>
              <p className="text-muted-foreground">Training phase changes what your results actually mean.</p>
            </div>

            <div className="space-y-3">
              {FITNESS_LEVELS.map((level) => (
                <button
                  key={level.id}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, fitnessLevel: level.id }))}
                  className={cn(
                    "w-full p-4 rounded-xl border transition-all text-left flex items-center gap-4",
                    formData.fitnessLevel === level.id
                      ? "border-primary bg-primary/10 neon-glow-cyan"
                      : "border-border bg-card hover:border-primary/50",
                  )}
                >
                  <div
                    className={cn(
                      "w-3 h-3 rounded-full",
                      level.color === "destructive" && "bg-destructive",
                      level.color === "warning" && "bg-warning",
                      level.color === "primary" && "bg-primary",
                      level.color === "success" && "bg-success",
                      level.color === "accent" && "bg-accent",
                    )}
                  />
                  <div>
                    <h3 className="font-semibold text-foreground">{level.label}</h3>
                    <p className="text-sm text-muted-foreground">{level.desc}</p>
                  </div>
                  {formData.fitnessLevel === level.id && <Check className="w-5 h-5 text-primary ml-auto" />}
                </button>
              ))}
            </div>
          </div>
        )

      case "nutrition":
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Dietary preferences?</h2>
              <p className="text-muted-foreground">Select all that apply to your current diet</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {DIETARY_PREFS.map((pref) => (
                <button
                  key={pref}
                  type="button"
                  onClick={() => toggleSelection("dietaryPreferences", pref)}
                  className={cn(
                    "px-4 py-2 rounded-full border transition-all text-sm",
                    formData.dietaryPreferences.includes(pref)
                      ? "border-accent bg-accent text-accent-foreground neon-glow-magenta"
                      : "border-border bg-card text-foreground hover:border-accent/50",
                  )}
                >
                  {pref}
                </button>
              ))}
            </div>
          </div>
        )

      case "sleep":
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Sleep goals</h2>
              <p className="text-muted-foreground">How many hours of sleep do you want per night?</p>
            </div>

            <div className="flex flex-col items-center gap-6">
              <div className="text-7xl font-bold text-primary neon-text-cyan">{formData.sleepGoal}h</div>

              <input
                type="range"
                min="5"
                max="10"
                step="0.5"
                value={formData.sleepGoal}
                onChange={(e) => setFormData((prev) => ({ ...prev, sleepGoal: Number.parseFloat(e.target.value) }))}
                className="w-full max-w-xs accent-primary"
              />

              <div className="flex justify-between w-full max-w-xs text-sm text-muted-foreground">
                <span>5 hours</span>
                <span>10 hours</span>
              </div>

              <p className="text-sm text-muted-foreground text-center max-w-sm">
                {formData.sleepGoal < 7
                  ? "Consider aiming for more sleep - 7-9 hours is optimal for most adults"
                  : formData.sleepGoal > 9
                    ? "Great ambition! Make sure your schedule allows for this"
                    : "Perfect target for optimal recovery and cognitive function"}
              </p>
            </div>
          </div>
        )

      case "supplements":
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Current supplements?</h2>
              <p className="text-muted-foreground">Select any supplements you are currently taking</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {SUPPLEMENTS.map((supp) => (
                <button
                  key={supp}
                  type="button"
                  onClick={() => toggleSelection("supplements", supp)}
                  className={cn(
                    "px-4 py-2 rounded-full border transition-all text-sm",
                    formData.supplements.includes(supp)
                      ? "border-success bg-success text-success-foreground neon-glow-lime"
                      : "border-border bg-card text-foreground hover:border-success/50",
                  )}
                >
                  {supp}
                </button>
              ))}
            </div>
          </div>
        )

      case "conditions":
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Health & injury history</h2>
              <p className="text-muted-foreground">
                Anything recurring? This can add panels and changes what we flag for a physician.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {CONDITIONS.map((condition) => (
                <button
                  key={condition}
                  type="button"
                  onClick={() => toggleSelection("healthConditions", condition)}
                  className={cn(
                    "px-4 py-2 rounded-full border transition-all text-sm",
                    formData.healthConditions.includes(condition)
                      ? "border-warning bg-warning text-warning-foreground"
                      : "border-border bg-card text-foreground hover:border-warning/50",
                  )}
                >
                  {condition}
                </button>
              ))}
            </div>

            <p className="text-xs text-muted-foreground text-center">
              This information is kept private and only used to personalize your health plan
            </p>
          </div>
        )

      case "motivation":
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">What are you chasing?</h2>
              <p className="text-muted-foreground">A time, a spot, a comeback. Tell us the actual target.</p>
            </div>

            <Textarea
              value={formData.motivation}
              onChange={(e) => setFormData((prev) => ({ ...prev, motivation: e.target.value }))}
              placeholder="I want to break 15:00 in the 5K this spring, stop cramping in the last mile, and finally stay healthy through a full season..."
              className="min-h-[150px] bg-input border-border resize-none"
            />

            <div className="flex flex-wrap gap-2">
              {["Break a PR", "Earn a starting spot", "Come back from injury", "Make a roster", "Extend my career"].map((quick) => (
                <button
                  key={quick}
                  type="button"
                  onClick={() =>
                    setFormData((prev) => ({
                      ...prev,
                      motivation: prev.motivation + (prev.motivation ? ", " : "") + quick.toLowerCase(),
                    }))
                  }
                  className="px-3 py-1 rounded-full border border-border bg-card text-xs text-muted-foreground hover:border-primary/50 transition-all"
                >
                  + {quick}
                </button>
              ))}
            </div>
          </div>
        )

      case "timeline":
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Your timeline</h2>
              <p className="text-muted-foreground">When do you want to see results?</p>
            </div>

            <div className="space-y-3">
              {TIMELINES.map((timeline) => (
                <button
                  key={timeline.id}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, timeline: timeline.id }))}
                  className={cn(
                    "w-full p-4 rounded-xl border transition-all text-left",
                    formData.timeline === timeline.id
                      ? "border-primary bg-primary/10 neon-glow-cyan"
                      : "border-border bg-card hover:border-primary/50",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground">{timeline.label}</h3>
                      <p className="text-sm text-muted-foreground">{timeline.desc}</p>
                    </div>
                    {formData.timeline === timeline.id && <Check className="w-5 h-5 text-primary" />}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )

      case "panel": {
        const panels = getRecommendedPanels(formData.sport, formData.position)
        const position = getPosition(formData.sport, formData.position)
        const sportLabel = SPORTS.find((s) => s.id === formData.sport)?.label
        const typeIcon = {
          blood: Activity,
          genetic: DnaIcon,
          microbiome: Microscope,
          performance: TrendingUp,
          hormone: FlaskConical,
        }

        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">Your selected testing panel</h2>
              <p className="text-muted-foreground">
                Built for a {position?.label?.toLowerCase()} in {sportLabel?.toLowerCase()}. Not a generic panel.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-card border border-border text-center">
                <p className="text-2xl font-bold text-primary">{panels.length}</p>
                <p className="text-xs text-muted-foreground">Panels selected</p>
              </div>
              <div className="p-3 rounded-xl bg-card border border-border text-center">
                <p className="text-2xl font-bold text-accent">
                  {panels.reduce((sum, p) => sum + p.markers.length, 0)}
                </p>
                <p className="text-xs text-muted-foreground">Markers tracked</p>
              </div>
              <div className="p-3 rounded-xl bg-card border border-border text-center">
                <p className="text-2xl font-bold text-success">
                  {new Set(panels.map((p) => p.vendor)).size}
                </p>
                <p className="text-xs text-muted-foreground">Existing vendors</p>
              </div>
            </div>

            <div className="space-y-3">
              {panels.map((panel) => {
                const Icon = typeIcon[panel.type]
                return (
                  <div key={panel.id} className="p-4 rounded-xl bg-card border border-border">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <h3 className="font-medium text-foreground text-sm">{panel.name}</h3>
                          <span
                            className={cn(
                              "text-xs px-2 py-0.5 rounded-full border flex-shrink-0",
                              panel.priority === "core"
                                ? "bg-primary/10 text-primary border-primary/30"
                                : "bg-secondary text-muted-foreground border-border",
                            )}
                          >
                            {panel.priority}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">{panel.rationale}</p>
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {panel.markers.slice(0, 5).map((marker) => (
                            <span
                              key={marker}
                              className="text-xs px-2 py-0.5 rounded bg-secondary/60 text-muted-foreground"
                            >
                              {marker}
                            </span>
                          ))}
                          {panel.markers.length > 5 && (
                            <span className="text-xs px-2 py-0.5 text-muted-foreground">
                              +{panel.markers.length - 5} more
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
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

            <div className="p-4 rounded-xl bg-secondary/40 border border-border">
              <p className="text-xs text-muted-foreground leading-relaxed">
                We route you to existing lab and genetic vendors rather than building our own hardware, which is what
                keeps this affordable. Every recommendation generated from your results is evidence-based and cited.
              </p>
            </div>
          </div>
        )
      }

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 grid-bg opacity-40" />

      <div className="relative z-10 max-w-2xl mx-auto px-4 py-10">
        {/* Progress */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 border border-primary/40 bg-primary/10 flex items-center justify-center">
                <span className="font-mono text-xs font-bold leading-none text-primary">H</span>
              </div>
              <span className="font-mono text-sm font-semibold uppercase tracking-[0.2em] text-foreground">Helix</span>
            </div>
            <span className="mono-label">
              {String(currentStep + 1).padStart(2, "0")} / {String(STEPS.length).padStart(2, "0")}
              <span className="ml-2 text-foreground">{STEPS[currentStep].title}</span>
            </span>
          </div>

          {/* Segmented progress rail */}
          <div className="flex gap-px">
            {STEPS.map((step, index) => (
              <button
                key={step.id}
                type="button"
                onClick={() => index < currentStep && setCurrentStep(index)}
                disabled={index > currentStep}
                aria-label={step.title}
                aria-current={index === currentStep ? "step" : undefined}
                className={cn(
                  "h-1 flex-1 transition-colors",
                  index < currentStep && "bg-primary/50 cursor-pointer hover:bg-primary",
                  index === currentStep && "bg-primary",
                  index > currentStep && "bg-border",
                )}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="border border-border bg-card p-8 mb-4">{renderStepContent()}</div>

        {/* Navigation */}
        <div className="flex gap-2">
          {currentStep > 0 && (
            <Button
              variant="outline"
              onClick={() => setCurrentStep((prev) => prev - 1)}
              className="h-11 flex-1 border-border bg-transparent"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-2" strokeWidth={1.75} />
              Back
            </Button>
          )}

          {currentStep < STEPS.length - 1 ? (
            <Button
              onClick={() => setCurrentStep((prev) => prev + 1)}
              disabled={!canProceed()}
              className="h-11 flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
            >
              Continue
              <ArrowRight className="w-3.5 h-3.5 ml-2" strokeWidth={1.75} />
            </Button>
          ) : (
            <Button
              onClick={handleComplete}
              disabled={!canProceed() || isCompleting}
              className="h-11 flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
            >
              {isCompleting ? (
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                  <span>Building protocol</span>
                </div>
              ) : (
                <span>Confirm Panel</span>
              )}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
