// Sport-specific testing logic.
// A quarterback and a D-lineman should not get the same panel.
// Each sport/position maps to a distinct set of lab + genetic panels,
// routed to existing third-party vendors (we don't build hardware).

export interface Position {
  id: string
  label: string
  /** What the position actually demands physiologically */
  demands: string[]
}

export interface Sport {
  id: string
  label: string
  category: "team" | "endurance" | "strength" | "skill" | "combat"
  positions: Position[]
}

export const SPORTS: Sport[] = [
  {
    id: "football",
    label: "Football",
    category: "team",
    positions: [
      { id: "qb", label: "Quarterback", demands: ["Cognitive processing", "Rotational power", "Low collision load"] },
      { id: "wr", label: "Wide Receiver", demands: ["Max velocity", "Soft tissue resilience", "Repeat sprint"] },
      { id: "rb", label: "Running Back", demands: ["Collision tolerance", "Repeat power", "Recovery turnover"] },
      { id: "ol", label: "Offensive Line", demands: ["Absolute strength", "Mass maintenance", "Cardiometabolic risk"] },
      { id: "dl", label: "Defensive Line", demands: ["Absolute strength", "Mass maintenance", "Cardiometabolic risk"] },
      { id: "lb", label: "Linebacker", demands: ["Collision tolerance", "Power endurance", "Inflammation load"] },
      { id: "db", label: "Defensive Back", demands: ["Max velocity", "Hamstring resilience", "Reactive agility"] },
      { id: "k", label: "Kicker / Punter", demands: ["Rotational power", "Neuromuscular precision", "Low volume"] },
    ],
  },
  {
    id: "distance-running",
    label: "Distance Running",
    category: "endurance",
    positions: [
      { id: "800-1500", label: "Middle Distance (800-1500m)", demands: ["Lactate tolerance", "Iron turnover", "Anaerobic power"] },
      { id: "5k-10k", label: "5K / 10K", demands: ["VO2 max", "Iron status", "Running economy"] },
      { id: "marathon", label: "Marathon", demands: ["Substrate utilization", "Iron status", "Bone density"] },
      { id: "ultra", label: "Ultra / Trail", demands: ["GI tolerance", "Micronutrient depletion", "Cortisol load"] },
    ],
  },
  {
    id: "swimming",
    label: "Swimming",
    category: "endurance",
    positions: [
      { id: "sprint", label: "Sprint (50-100)", demands: ["Anaerobic power", "Shoulder resilience", "Neuromuscular output"] },
      { id: "mid", label: "Middle Distance (200-400)", demands: ["Lactate tolerance", "Iron status", "Recovery turnover"] },
      { id: "distance", label: "Distance (800-1500)", demands: ["VO2 max", "Iron status", "Energy availability"] },
      { id: "im", label: "IM / Multi-event", demands: ["Mixed energy systems", "Recovery turnover", "Inflammation load"] },
    ],
  },
  {
    id: "basketball",
    label: "Basketball",
    category: "team",
    positions: [
      { id: "guard", label: "Guard", demands: ["Repeat sprint", "Ankle/knee resilience", "Cognitive load"] },
      { id: "wing", label: "Wing / Forward", demands: ["Jump load", "Tendon health", "Aerobic base"] },
      { id: "center", label: "Center", demands: ["Absolute strength", "Joint load", "Mass maintenance"] },
    ],
  },
  {
    id: "soccer",
    label: "Soccer",
    category: "team",
    positions: [
      { id: "gk", label: "Goalkeeper", demands: ["Reactive power", "Low aerobic volume", "Cognitive processing"] },
      { id: "def", label: "Defender", demands: ["Repeat sprint", "Collision tolerance", "Aerobic base"] },
      { id: "mid", label: "Midfielder", demands: ["Highest aerobic load", "Iron turnover", "Energy availability"] },
      { id: "fwd", label: "Forward", demands: ["Max velocity", "Hamstring resilience", "Repeat sprint"] },
    ],
  },
  {
    id: "cycling",
    label: "Cycling / Triathlon",
    category: "endurance",
    positions: [
      { id: "sprinter", label: "Sprinter / Track", demands: ["Anaerobic power", "Muscle mass", "Neuromuscular output"] },
      { id: "climber", label: "Climber / GC", demands: ["Power-to-weight", "Bone density", "Energy availability"] },
      { id: "tri", label: "Triathlon", demands: ["Multi-modal load", "Iron status", "GI tolerance"] },
    ],
  },
  {
    id: "strength",
    label: "Strength Sports",
    category: "strength",
    positions: [
      { id: "powerlifting", label: "Powerlifting", demands: ["Absolute strength", "Joint load", "Hormonal status"] },
      { id: "weightlifting", label: "Olympic Weightlifting", demands: ["Rate of force", "Joint load", "CNS recovery"] },
      { id: "crossfit", label: "CrossFit / Hybrid", demands: ["Mixed energy systems", "Inflammation load", "Recovery turnover"] },
    ],
  },
  {
    id: "combat",
    label: "Combat Sports",
    category: "combat",
    positions: [
      { id: "striking", label: "Striking (Boxing / Muay Thai)", demands: ["Weight cutting", "Neuro health", "Anaerobic power"] },
      { id: "grappling", label: "Grappling (BJJ / Wrestling)", demands: ["Weight cutting", "Grip endurance", "Skin/immune load"] },
      { id: "mma", label: "MMA", demands: ["Mixed energy systems", "Weight cutting", "Neuro health"] },
    ],
  },
  {
    id: "racquet",
    label: "Racquet Sports",
    category: "skill",
    positions: [
      { id: "singles", label: "Singles", demands: ["Repeat sprint", "Shoulder/elbow load", "Heat tolerance"] },
      { id: "doubles", label: "Doubles", demands: ["Reactive power", "Shoulder load", "Cognitive processing"] },
    ],
  },
]

export const COMPETITION_LEVELS = [
  { id: "recreational", label: "Recreational", desc: "Training seriously, not competing" },
  { id: "high-school", label: "High School", desc: "Interscholastic competition" },
  { id: "collegiate", label: "Collegiate", desc: "NCAA or equivalent" },
  { id: "semi-pro", label: "Semi-Pro / Elite Amateur", desc: "National-level amateur" },
  { id: "professional", label: "Professional", desc: "Sport is your job" },
  { id: "masters", label: "Masters", desc: "Age-group competition" },
]

export const PERFORMANCE_GOALS = [
  { id: "speed", label: "Get Faster" },
  { id: "power", label: "More Power / Explosiveness" },
  { id: "endurance", label: "Extend Endurance" },
  { id: "recovery", label: "Recover Faster" },
  { id: "injury", label: "Stay Injury-Free" },
  { id: "body-comp", label: "Change Body Composition" },
  { id: "sleep", label: "Fix Sleep" },
  { id: "energy", label: "Stable Daily Energy" },
  { id: "gut", label: "Solve Gut / Fueling Issues" },
  { id: "cognition", label: "Sharper Under Pressure" },
  { id: "longevity", label: "Extend Career Longevity" },
  { id: "weight-cut", label: "Safer Weight Cuts" },
]

export interface PanelRecommendation {
  id: string
  name: string
  vendor: string
  type: "blood" | "genetic" | "microbiome" | "performance" | "hormone"
  /** Why this panel for this athlete specifically */
  rationale: string
  markers: string[]
  cadence: string
  priority: "core" | "recommended" | "optional"
}

const BASE_PANEL: PanelRecommendation[] = [
  {
    id: "athlete-baseline",
    name: "Athlete Baseline Blood Panel",
    vendor: "Quest Diagnostics",
    type: "blood",
    rationale: "Establishes your metabolic, hematologic, and inflammatory baseline before we change anything.",
    markers: ["CBC w/ diff", "CMP", "Ferritin", "hs-CRP", "Vitamin D", "Lipid panel w/ ApoB"],
    cadence: "Every 3-4 months",
    priority: "core",
  },
  {
    id: "performance-genomics",
    name: "Performance Genomics Panel",
    vendor: "Nebula Genomics",
    type: "genetic",
    rationale:
      "Genetics are fixed, so this is a one-time test that permanently shapes your training, recovery windows, and nutrition constraints.",
    markers: ["ACTN3", "ACE", "IL-6", "PPARGC1A", "MTHFR", "HLA-DQ2.5/DQ8", "CYP1A2", "COL5A1"],
    cadence: "Once",
    priority: "core",
  },
]

/**
 * Selects testing based on who the athlete actually is,
 * not a one-size-fits-all panel.
 */
export function getRecommendedPanels(sportId: string, positionId: string): PanelRecommendation[] {
  const panels: PanelRecommendation[] = [...BASE_PANEL]
  const sport = SPORTS.find((s) => s.id === sportId)

  // Endurance athletes: iron turnover and energy availability dominate
  if (sport?.category === "endurance") {
    panels.push({
      id: "iron-deep",
      name: "Extended Iron & Hemoglobin Panel",
      vendor: "LabCorp",
      type: "blood",
      rationale:
        "Foot-strike and exercise-induced hemolysis make iron depletion the single most common cause of unexplained performance loss in endurance athletes.",
      markers: ["Ferritin", "TIBC", "Transferrin saturation", "Serum iron", "Reticulocyte Hgb", "Hepcidin"],
      cadence: "Every 8-12 weeks in season",
      priority: "core",
    })
    panels.push({
      id: "energy-availability",
      name: "Energy Availability & Bone Panel",
      vendor: "Quest Diagnostics",
      type: "hormone",
      rationale:
        "High-volume endurance training with insufficient intake suppresses sex hormones and bone turnover before any symptom appears.",
      markers: ["Total/Free Testosterone", "Estradiol", "LH/FSH", "IGF-1", "T3/TSH", "CTX bone turnover"],
      cadence: "Every 6 months",
      priority: "recommended",
    })
    panels.push({
      id: "vo2-lactate",
      name: "VO2 Max + Lactate Threshold Test",
      vendor: "Local Performance Lab",
      type: "performance",
      rationale: "Anchors your training zones to measured physiology instead of age-based heart rate formulas.",
      markers: ["VO2 max", "VT1/VT2", "Lactate curve", "Fat/carb crossover", "Running or cycling economy"],
      cadence: "2x per year",
      priority: "core",
    })
  }

  // Collision / high-mass positions: cardiometabolic risk is the real threat
  if (["ol", "dl", "center", "powerlifting"].includes(positionId)) {
    panels.push({
      id: "cardiometabolic",
      name: "Advanced Cardiometabolic Panel",
      vendor: "Boston Heart Diagnostics",
      type: "blood",
      rationale:
        "Large-mass positions carry meaningfully elevated cardiometabolic risk that a standard lipid panel misses entirely.",
      markers: ["ApoB", "Lp(a)", "LDL-P", "Fasting insulin", "HbA1c", "Homocysteine", "NT-proBNP"],
      cadence: "Every 6 months",
      priority: "core",
    })
    panels.push({
      id: "sleep-apnea",
      name: "Sleep Architecture Screen",
      vendor: "WatchPAT Home Study",
      type: "performance",
      rationale:
        "Sleep-disordered breathing is markedly more prevalent at high neck circumference and silently destroys recovery capacity.",
      markers: ["AHI", "Oxygen desaturation index", "Sleep stage distribution", "Snore index"],
      cadence: "Annually",
      priority: "recommended",
    })
  }

  // Soft tissue / speed positions: hamstring and tendon resilience
  if (["wr", "db", "fwd", "guard", "rb", "singles"].includes(positionId)) {
    panels.push({
      id: "soft-tissue",
      name: "Soft Tissue & Collagen Panel",
      vendor: "Nebula Genomics",
      type: "genetic",
      rationale:
        "Max-velocity positions live and die by hamstring and tendon integrity. Collagen variants change your loading progression and warm-up requirements.",
      markers: ["COL1A1", "COL5A1", "MMP3", "TNC", "GDF5"],
      cadence: "Once",
      priority: "recommended",
    })
    panels.push({
      id: "recovery-inflammation",
      name: "Recovery & Inflammation Panel",
      vendor: "Quest Diagnostics",
      type: "blood",
      rationale: "Tracks whether repeat-sprint load is being absorbed or accumulating as unresolved damage.",
      markers: ["CK", "LDH", "hs-CRP", "IL-6", "Cortisol", "Testosterone:Cortisol ratio"],
      cadence: "Every 6-8 weeks in season",
      priority: "core",
    })
  }

  // Cognitive / processing positions
  if (["qb", "gk", "k", "doubles"].includes(positionId)) {
    panels.push({
      id: "cognitive",
      name: "Cognitive Performance Panel",
      vendor: "Quest Diagnostics",
      type: "blood",
      rationale:
        "Your position is graded on decision speed under pressure, which is measurably tied to omega-3 index, B-vitamin status, and glycemic stability.",
      markers: ["Omega-3 index", "Homocysteine", "B12/Folate", "Ferritin", "Fasting glucose", "HbA1c"],
      cadence: "Every 4 months",
      priority: "core",
    })
    panels.push({
      id: "caffeine-genetics",
      name: "Stimulant & Sleep Chronotype Genetics",
      vendor: "Nebula Genomics",
      type: "genetic",
      rationale:
        "CYP1A2 and PER3 determine whether pre-game caffeine sharpens you or wrecks the night before the next game.",
      markers: ["CYP1A2", "ADORA2A", "PER3", "COMT"],
      cadence: "Once",
      priority: "recommended",
    })
  }

  // Combat sports / weight cutting
  if (sport?.category === "combat") {
    panels.push({
      id: "weight-cut-safety",
      name: "Weight Cut Safety Panel",
      vendor: "LabCorp",
      type: "blood",
      rationale:
        "Repeated dehydration cycles stress renal function and electrolyte handling. This establishes what your body can actually tolerate.",
      markers: ["eGFR", "Cystatin C", "Electrolytes", "Serum osmolality", "Aldosterone", "Uric acid"],
      cadence: "Before each camp",
      priority: "core",
    })
    panels.push({
      id: "rmr-body-comp",
      name: "RMR + DEXA Body Composition",
      vendor: "Local Performance Lab",
      type: "performance",
      rationale: "Sets a true floor for your walking-around weight and how much of a cut is actually available to you.",
      markers: ["Resting metabolic rate", "Lean mass", "Fat mass", "Bone mineral density", "Visceral adipose"],
      cadence: "Before and after each camp",
      priority: "core",
    })
  }

  // Strength sports: hormonal and joint load
  if (sport?.category === "strength") {
    panels.push({
      id: "hormonal-strength",
      name: "Full Hormone & Recovery Panel",
      vendor: "Quest Diagnostics",
      type: "hormone",
      rationale:
        "High absolute loads are driven by androgen status and CNS recovery. Declining ratios predict stalls weeks before the bar does.",
      markers: ["Total/Free Testosterone", "SHBG", "Estradiol", "Cortisol AM", "DHEA-S", "IGF-1", "Prolactin"],
      cadence: "Every 3 months",
      priority: "core",
    })
  }

  // Team sport aerobic load
  if (sport?.category === "team" && ["mid", "midfielder", "lb", "wing"].includes(positionId)) {
    panels.push({
      id: "aerobic-team",
      name: "VO2 Max + Repeat Sprint Assessment",
      vendor: "Local Performance Lab",
      type: "performance",
      rationale:
        "Your position covers the most ground of anyone on the field, so aerobic ceiling and sprint recovery drive your minutes.",
      markers: ["VO2 max", "VT1/VT2", "Repeat sprint decrement", "Heart rate recovery"],
      cadence: "Preseason and midseason",
      priority: "core",
    })
  }

  // Everyone gets gut screening if fueling matters
  if (sport?.category === "endurance" || ["ultra", "tri", "marathon"].includes(positionId)) {
    panels.push({
      id: "gi-map",
      name: "GI-MAP Microbiome Analysis",
      vendor: "Diagnostic Solutions",
      type: "microbiome",
      rationale:
        "Race-day GI distress is the most common reason endurance athletes fail to execute a fueling plan they trained with.",
      markers: ["Commensal balance", "Pathogens", "Zonulin", "Secretory IgA", "Pancreatic elastase"],
      cadence: "Annually or after GI issues",
      priority: "recommended",
    })
  }

  return panels
}

export function getSport(sportId: string) {
  return SPORTS.find((s) => s.id === sportId)
}

export function getPosition(sportId: string, positionId: string) {
  return SPORTS.find((s) => s.id === sportId)?.positions.find((p) => p.id === positionId)
}
