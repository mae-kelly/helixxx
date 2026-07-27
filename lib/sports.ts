// Sport individualization entry point.
//
// A starting pitcher, a catcher, an offensive lineman, a marathoner and a 105kg
// powerlifter should never see the same panel or the same monitoring calendar.
// Sport supplies the dossier, position supplies the demand tags, and the tags
// resolve to specific assays in lib/sport-panels.ts.

import { FIELD_SPORTS } from "./sports-catalog-field"
import { INDIVIDUAL_SPORTS } from "./sports-catalog-individual"
import { buildPanels } from "./sport-panels"
import type { Sport, SportCategory } from "./sports-types"

export type { Sport, Position, SportProfile, PanelRecommendation, DemandTag, SportCategory, PanelType } from "./sports-types"
export { TAG_LABELS } from "./sport-panels"

export const SPORTS: Sport[] = [...FIELD_SPORTS, ...INDIVIDUAL_SPORTS].sort((a, b) => a.label.localeCompare(b.label))

export const CATEGORY_LABELS: Record<SportCategory, string> = {
  team: "Team & Field",
  endurance: "Endurance",
  strength: "Strength",
  combat: "Combat",
  racquet: "Racquet",
  skill: "Skill & Action",
  precision: "Precision",
  water: "Water",
  winter: "Winter",
  motor: "Motorsport",
  aesthetic: "Aesthetic & Judged",
  tactical: "Tactical & Esports",
}

export const CATEGORY_ORDER: SportCategory[] = [
  "team",
  "endurance",
  "strength",
  "combat",
  "racquet",
  "water",
  "winter",
  "skill",
  "precision",
  "aesthetic",
  "motor",
  "tactical",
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

export function getSport(sportId: string) {
  return SPORTS.find((s) => s.id === sportId)
}

export function getPosition(sportId: string, positionId: string) {
  return getSport(sportId)?.positions.find((p) => p.id === positionId)
}

export function getSportsByCategory(category: SportCategory) {
  return SPORTS.filter((s) => s.category === category)
}

export function searchSports(query: string) {
  const q = query.trim().toLowerCase()
  if (!q) return SPORTS
  return SPORTS.filter(
    (s) =>
      s.label.toLowerCase().includes(q) ||
      s.tagline.toLowerCase().includes(q) ||
      CATEGORY_LABELS[s.category].toLowerCase().includes(q) ||
      s.positions.some((p) => p.label.toLowerCase().includes(q)),
  )
}

/**
 * Selects testing based on who the athlete actually is — this sport, this
 * position — not a one-size-fits-all panel.
 */
export function getRecommendedPanels(sportId: string, positionId: string) {
  const sport = getSport(sportId)
  if (!sport) return []
  const position = sport.positions.find((p) => p.id === positionId) ?? sport.positions[0]
  if (!position) return []
  return buildPanels(sport, position)
}
