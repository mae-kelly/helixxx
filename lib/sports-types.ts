// Core types for the sport individualization engine.
//
// The whole point: a starting pitcher, a catcher, an offensive lineman, a
// marathoner and a 105kg powerlifter should never see the same panel, the same
// monitoring calendar, or the same failure-mode language. Sport gives us the
// context, position/event gives us the demand profile, and demand tags give us
// the specific assays worth paying for.

export type SportCategory =
  | "team"
  | "endurance"
  | "strength"
  | "combat"
  | "racquet"
  | "skill"
  | "precision"
  | "water"
  | "winter"
  | "motor"
  | "aesthetic"
  | "tactical"

/**
 * Demand tags are the connective tissue between a position and a panel.
 * Every tag maps to a specific assay set in lib/sport-panels.ts.
 */
export type DemandTag =
  | "throwing-arm"
  | "collision"
  | "weight-class"
  | "jump-load"
  | "speed-hamstring"
  | "cognitive"
  | "heat"
  | "hypoxia"
  | "bone-load"
  | "grip"
  | "spine-extension"
  | "overhead-shoulder"
  | "leanness"
  | "rotational"
  | "vision-tracking"
  | "vibration"
  | "cold-airway"
  | "pool-airway"
  | "aerobic-max"
  | "anaerobic"
  | "mass"
  | "travel-circadian"
  | "gi-fueling"
  | "hormonal"
  | "asymmetry"
  | "mat-skin"
  | "fine-motor"
  | "reaction"
  | "breath-hold"
  | "ultra-depletion"
  | "single-leg-landing"
  | "hydration-cramp"

export interface Position {
  id: string
  label: string
  /** Short position-specific framing shown under the label */
  note: string
  /** What the position actually demands physiologically */
  demands: string[]
  /** Drives which assays get added on top of the sport panel */
  tags: DemandTag[]
}

export interface MonitoringWindow {
  phase: string
  focus: string
}

/**
 * The sport dossier. This is what makes the preview feel like it was written
 * for one sport and one sport only.
 */
export interface SportProfile {
  /** Dominant energy system / bioenergetic signature */
  energySystem: string
  /** Shape of the competitive calendar */
  season: string
  /** What the physical load actually looks like week to week */
  loadSignature: string
  /** The #1 reason athletes in this sport quietly underperform */
  dominantFailure: string
  /** Injuries this sport actually produces */
  injuryProfile: string[]
  /** Markers most predictive of performance in this specific sport */
  watchMarkers: string[]
  /** Sport-specific testing calendar */
  monitoring: MonitoringWindow[]
}

export interface Sport {
  id: string
  label: string
  category: SportCategory
  /** One line that proves we understand this sport */
  tagline: string
  profile: SportProfile
  /** Label used for the position step, since "position" is wrong for most sports */
  positionNoun: string
  positions: Position[]
}

export type PanelType = "blood" | "genetic" | "microbiome" | "performance" | "hormone" | "imaging" | "neuro"

export interface PanelRecommendation {
  id: string
  name: string
  vendor: string
  type: PanelType
  /** Why this panel for this athlete specifically */
  rationale: string
  markers: string[]
  cadence: string
  priority: "core" | "recommended" | "optional"
  /** What surfaced this panel: sport, position, or a demand tag */
  source?: string
}
