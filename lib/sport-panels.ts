import type { DemandTag, PanelRecommendation, Sport, Position } from "./sports-types"

/**
 * Every demand tag maps to a concrete assay set with a rationale written for
 * that demand specifically. This is what stops a catcher and a center fielder
 * from receiving the same recommendation.
 */
const TAG_PANELS: Record<DemandTag, Omit<PanelRecommendation, "source">> = {
  "throwing-arm": {
    id: "throwing-arm",
    name: "Throwing Arm Tissue & Recovery Panel",
    vendor: "Quest Diagnostics",
    type: "blood",
    rationale:
      "Overhead throwing puts the highest recorded torque on the human elbow. Collagen turnover and inflammatory clearance decide whether that torque becomes adaptation or a UCL tear.",
    markers: ["CK", "hs-CRP", "IL-6", "P1NP", "CTX", "Vitamin D", "Testosterone:Cortisol"],
    cadence: "Every 3-4 weeks in season",
    priority: "core",
  },
  collision: {
    id: "collision",
    name: "Impact Load & Neuroinflammation Panel",
    vendor: "Quanterix / Simoa",
    type: "neuro",
    rationale:
      "Repeated collisions produce sub-clinical axonal injury that no symptom checklist detects. NfL and GFAP quantify what your brain actually absorbed this week.",
    markers: ["NfL", "GFAP", "UCH-L1", "Tau", "S100B", "hs-CRP"],
    cadence: "Preseason, midseason, post-season",
    priority: "core",
  },
  "weight-class": {
    id: "weight-class",
    name: "Weight Cut Safety & Renal Panel",
    vendor: "LabCorp",
    type: "blood",
    rationale:
      "Every cut is a controlled dehydration event. This establishes how much fluid loss your kidneys and electrolyte handling can actually tolerate before performance and safety break down.",
    markers: ["eGFR", "Cystatin C", "Serum osmolality", "Sodium / Potassium / Chloride", "Aldosterone", "Uric acid", "Urine specific gravity"],
    cadence: "Before and after each cut",
    priority: "core",
  },
  "jump-load": {
    id: "jump-load",
    name: "Tendon & Jump Load Panel",
    vendor: "Quest Diagnostics",
    type: "blood",
    rationale:
      "Patellar and Achilles tendons remodel on a slower clock than muscle. Collagen synthesis markers show whether your jump volume is being absorbed or accumulating as tendinopathy.",
    markers: ["P1NP", "CTX", "Vitamin D", "hs-CRP", "CK", "Magnesium"],
    cadence: "Every 8 weeks in season",
    priority: "core",
  },
  "speed-hamstring": {
    id: "speed-hamstring",
    name: "Sprint Tissue & Collagen Genetics",
    vendor: "Nebula Genomics",
    type: "genetic",
    rationale:
      "At max velocity the hamstring absorbs force it cannot be strengthened out of. Collagen and inflammatory variants change your required warm-up length and sprint exposure progression.",
    markers: ["COL1A1", "COL5A1", "MMP3", "TNC", "GDF5", "ACTN3", "IL-6"],
    cadence: "Once",
    priority: "core",
  },
  cognitive: {
    id: "cognitive",
    name: "Decision Speed & Neurometabolic Panel",
    vendor: "Quest Diagnostics",
    type: "blood",
    rationale:
      "Your role is graded on decision quality under pressure, which tracks measurably with omega-3 index, B-vitamin status and glycemic stability — not with strength.",
    markers: ["Omega-3 index", "Homocysteine", "B12 / Folate", "Ferritin", "Fasting glucose", "HbA1c", "Magnesium"],
    cadence: "Every 4 months",
    priority: "core",
  },
  heat: {
    id: "heat",
    name: "Sweat Sodium & Heat Tolerance Test",
    vendor: "Precision Fuel & Hydration",
    type: "performance",
    rationale:
      "Sweat sodium concentration varies fivefold between athletes and is not guessable. In your sport, cramping and late-event decline are usually a sodium problem, not a fitness problem.",
    markers: ["Sweat sodium concentration", "Sweat rate", "Core temperature response", "Plasma volume", "Heat acclimation index"],
    cadence: "Preseason and before heat blocks",
    priority: "core",
  },
  hypoxia: {
    id: "hypoxia",
    name: "Altitude Response & Hematology Panel",
    vendor: "LabCorp",
    type: "blood",
    rationale:
      "Altitude response is highly individual. Erythropoietic and iron markers tell you whether an altitude block will build hemoglobin mass or just deplete you.",
    markers: ["Hemoglobin mass", "Hematocrit", "EPO", "Reticulocyte count", "Ferritin", "Hepcidin", "Transferrin saturation"],
    cadence: "Before, during and after altitude exposure",
    priority: "core",
  },
  "bone-load": {
    id: "bone-load",
    name: "Bone Density & Turnover Assessment",
    vendor: "DEXA + Quest Diagnostics",
    type: "imaging",
    rationale:
      "Your sport loads bone repeatedly and hard. Density plus turnover markers distinguish healthy remodeling from an accumulating stress fracture months before pain appears.",
    markers: ["DEXA BMD (spine, hip, total)", "CTX", "P1NP", "Vitamin D", "PTH", "Calcium", "Phosphate"],
    cadence: "Annually, or every 6 months if previously fractured",
    priority: "core",
  },
  grip: {
    id: "grip",
    name: "Forearm Isometric & Grip Endurance Assessment",
    vendor: "Local Performance Lab",
    type: "performance",
    rationale:
      "Grip failure ends your efforts before anything else does. Measuring isometric endurance and forearm oxygenation tells you whether the limit is strength, perfusion or recovery.",
    markers: ["Max grip force", "Isometric endurance to failure", "Forearm NIRS oxygenation", "Repeat grip decrement", "Bilateral asymmetry"],
    cadence: "Every 3 months",
    priority: "recommended",
  },
  "spine-extension": {
    id: "spine-extension",
    name: "Lumbar Load & Spine Imaging Review",
    vendor: "Sports Medicine Imaging",
    type: "imaging",
    rationale:
      "Repeated lumbar extension under load produces pars stress and facet irritation that plain function tests miss. Early imaging changes are reversible; late ones are not.",
    markers: ["Lumbar MRI or SPECT if symptomatic", "Pars interarticularis status", "Disc hydration", "Extension range", "Erector endurance test"],
    cadence: "Baseline, then as symptoms dictate",
    priority: "recommended",
  },
  "overhead-shoulder": {
    id: "overhead-shoulder",
    name: "Overhead Shoulder Integrity Assessment",
    vendor: "Sports Medicine Imaging",
    type: "imaging",
    rationale:
      "Repeated overhead loading remodels the shoulder asymmetrically. Range, rotation deficit and cuff imaging predict labral and cuff failure well before pain limits you.",
    markers: ["Glenohumeral internal rotation deficit", "Total rotational range", "Cuff strength ratio", "Scapular dyskinesis", "Ultrasound cuff and labrum"],
    cadence: "Preseason and midseason",
    priority: "core",
  },
  leanness: {
    id: "leanness",
    name: "Energy Availability & RED-S Screen",
    vendor: "Quest Diagnostics",
    type: "hormone",
    rationale:
      "Your sport applies direct leanness pressure. Low energy availability suppresses sex hormones, thyroid and bone turnover long before body weight or performance visibly change.",
    markers: ["Total / Free Testosterone", "Estradiol", "LH / FSH", "T3 / T4 / TSH", "IGF-1", "Leptin", "Cortisol", "CTX"],
    cadence: "Every 3 months during restriction",
    priority: "core",
  },
  rotational: {
    id: "rotational",
    name: "Rotational Power & Asymmetry Assessment",
    vendor: "Local Performance Lab",
    type: "performance",
    rationale:
      "You generate near-maximal rotation in one direction only. Quantifying the left-right deficit is the single best predictor of the lumbar and hip breakdown this sport produces.",
    markers: ["Peak rotational velocity", "Left-right rotational power deficit", "Thoracic rotation range", "Hip internal rotation", "Anti-rotation strength"],
    cadence: "Every 3 months",
    priority: "core",
  },
  "vision-tracking": {
    id: "vision-tracking",
    name: "Sports Vision & Tracking Assessment",
    vendor: "Sports Vision Clinic",
    type: "neuro",
    rationale:
      "Your sport is bounded by how fast you can acquire and track a small fast object. Dynamic visual acuity and saccadic speed are trainable and measurable — and rarely tested.",
    markers: ["Dynamic visual acuity", "Saccadic velocity", "Vergence facility", "Contrast sensitivity", "Depth perception", "Visual reaction time"],
    cadence: "Annually",
    priority: "recommended",
  },
  vibration: {
    id: "vibration",
    name: "Vibration Exposure & Vascular Screen",
    vendor: "Occupational Health Lab",
    type: "performance",
    rationale:
      "Sustained hand-arm vibration causes measurable vascular and nerve change. Early detection is the only way to avoid permanent loss of grip sensation and force.",
    markers: ["Hand-arm vibration exposure dose", "Vibrotactile threshold", "Cold provocation response", "Nerve conduction", "Grip force retention"],
    cadence: "Annually",
    priority: "recommended",
  },
  "cold-airway": {
    id: "cold-airway",
    name: "Cold Air Bronchoconstriction Challenge",
    vendor: "Pulmonary Function Lab",
    type: "performance",
    rationale:
      "High ventilation in cold dry air causes exercise-induced bronchoconstriction in a large share of winter athletes, most of whom are never diagnosed and just call it 'bad lungs'.",
    markers: ["Spirometry FEV1 / FVC", "Eucapnic voluntary hyperventilation challenge", "FeNO", "Post-bronchodilator response", "Peak flow variability"],
    cadence: "Preseason, and after any suspected episode",
    priority: "core",
  },
  "pool-airway": {
    id: "pool-airway",
    name: "Chlorine Airway & Respiratory Panel",
    vendor: "Pulmonary Function Lab",
    type: "performance",
    rationale:
      "Chronic chloramine exposure in indoor pools drives airway inflammation and hyperresponsiveness that quietly caps your ventilatory ceiling.",
    markers: ["Spirometry", "FeNO airway inflammation", "Bronchial challenge", "IgE / allergy panel", "Post-bronchodilator response"],
    cadence: "Annually and after airway symptoms",
    priority: "recommended",
  },
  "aerobic-max": {
    id: "aerobic-max",
    name: "VO2 Max + Lactate Threshold Test",
    vendor: "Local Performance Lab",
    type: "performance",
    rationale:
      "Anchors your training zones to measured physiology instead of age-based heart rate formulas — the difference is often two full zones wide.",
    markers: ["VO2 max", "VT1 / VT2", "Lactate curve", "Fat / carbohydrate crossover", "Movement economy", "Heart rate recovery"],
    cadence: "2-3x per year",
    priority: "core",
  },
  anaerobic: {
    id: "anaerobic",
    name: "Anaerobic Power & Lactate Tolerance Test",
    vendor: "Local Performance Lab",
    type: "performance",
    rationale:
      "Your sport is decided in the glycolytic zone. Peak power, fatigue index and lactate clearance rate tell you whether to train the ceiling or the recovery.",
    markers: ["Peak anaerobic power", "Mean power over 30s", "Fatigue index", "Peak blood lactate", "Lactate clearance rate", "Buffering capacity"],
    cadence: "Every 3 months",
    priority: "core",
  },
  mass: {
    id: "mass",
    name: "Advanced Cardiometabolic Panel",
    vendor: "Boston Heart Diagnostics",
    type: "blood",
    rationale:
      "Carrying large body mass for sport performance meaningfully elevates cardiometabolic risk in ways a standard lipid panel misses entirely. This is the panel that protects the post-career decades.",
    markers: ["ApoB", "Lp(a)", "LDL-P", "Fasting insulin", "HbA1c", "Homocysteine", "NT-proBNP", "Blood pressure", "eGFR"],
    cadence: "Every 6 months",
    priority: "core",
  },
  "travel-circadian": {
    id: "travel-circadian",
    name: "Circadian & Chronotype Assessment",
    vendor: "Nebula Genomics + Sleep Lab",
    type: "genetic",
    rationale:
      "Your schedule fights your body clock constantly. Chronotype genetics plus melatonin timing let you shift deliberately instead of arriving flat.",
    markers: ["PER3", "CLOCK", "CRY1", "Dim light melatonin onset", "Cortisol awakening response", "Actigraphy sleep efficiency"],
    cadence: "Once for genetics, melatonin timing before major travel blocks",
    priority: "recommended",
  },
  "gi-fueling": {
    id: "gi-fueling",
    name: "GI-MAP Microbiome & Carbohydrate Tolerance",
    vendor: "Diagnostic Solutions",
    type: "microbiome",
    rationale:
      "GI distress is the most common reason athletes in your sport fail to execute a fueling plan they trained with. Gut permeability and absorption capacity are trainable once measured.",
    markers: ["Commensal balance", "Pathogens", "Zonulin", "Secretory IgA", "Pancreatic elastase", "Carbohydrate oxidation rate", "Lactulose-mannitol permeability"],
    cadence: "Annually or after any GI failure",
    priority: "core",
  },
  hormonal: {
    id: "hormonal",
    name: "Full Hormone & Recovery Panel",
    vendor: "Quest Diagnostics",
    type: "hormone",
    rationale:
      "Your training capacity is bounded by androgen status and central recovery. Declining ratios predict stalls and injuries weeks before performance shows it.",
    markers: ["Total / Free Testosterone", "SHBG", "Estradiol", "AM Cortisol", "DHEA-S", "IGF-1", "Prolactin", "Thyroid panel"],
    cadence: "Every 3 months",
    priority: "core",
  },
  asymmetry: {
    id: "asymmetry",
    name: "Bilateral Asymmetry & Force Plate Screen",
    vendor: "Local Performance Lab",
    type: "performance",
    rationale:
      "Your sport is structurally one-sided. Left-right force and range deficits compound until the loaded side fails — and asymmetry predicts that failure better than any blood marker.",
    markers: ["Bilateral force plate deficit", "Single-leg jump asymmetry", "Rotational range difference", "Limb girth difference", "Y-balance asymmetry"],
    cadence: "Every 3 months",
    priority: "core",
  },
  "mat-skin": {
    id: "mat-skin",
    name: "Skin Infection & Immune Surveillance Panel",
    vendor: "LabCorp",
    type: "blood",
    rationale:
      "Mat-borne infection costs more training days in your sport than any joint injury. Carrier screening and immune status keep you off the sidelines and off your teammates' skin.",
    markers: ["MRSA nasal / skin culture", "HSV-1 IgG (herpes gladiatorum)", "Tinea screen", "Secretory IgA", "hs-CRP", "WBC with differential"],
    cadence: "Preseason and after any skin lesion",
    priority: "core",
  },
  "fine-motor": {
    id: "fine-motor",
    name: "Tremor, Steadiness & Autonomic Assessment",
    vendor: "Neuro Performance Lab",
    type: "neuro",
    rationale:
      "Your score is decided by millimeters, which means physiological tremor and heart rate variability are literally the scoring mechanism. Caffeine and sleep move them measurably.",
    markers: ["Postural tremor amplitude", "Resting heart rate", "HRV (RMSSD)", "Baroreflex sensitivity", "Steadiness under pressure", "Magnesium"],
    cadence: "Every 3 months and before major competition",
    priority: "core",
  },
  reaction: {
    id: "reaction",
    name: "Reaction Latency & Neurocognitive Battery",
    vendor: "Neuro Performance Lab",
    type: "neuro",
    rationale:
      "Milliseconds decide your sport. Simple and choice reaction latency degrade sharply with sleep debt and low iron, and both are correctable once you can see the number.",
    markers: ["Simple reaction time", "Choice reaction time", "Go / no-go inhibition", "Psychomotor vigilance", "Processing speed", "Ferritin"],
    cadence: "Monthly in season",
    priority: "core",
  },
  "breath-hold": {
    id: "breath-hold",
    name: "Apnea Tolerance & Pulmonary Assessment",
    vendor: "Pulmonary Function Lab",
    type: "performance",
    rationale:
      "Breath-hold performance is limited by CO2 tolerance and lung volume, not willpower. Measuring both makes progression safe rather than a guess.",
    markers: ["Vital capacity", "Total lung capacity", "CO2 tolerance test", "SpO2 nadir", "Hypercapnic ventilatory response", "Hematocrit"],
    cadence: "Every 6 months",
    priority: "core",
  },
  "ultra-depletion": {
    id: "ultra-depletion",
    name: "Ultra Depletion & Renal Stress Panel",
    vendor: "LabCorp",
    type: "blood",
    rationale:
      "Events this long produce measurable rhabdomyolysis, hyponatremia and immune suppression. Post-event markers determine whether you recover in two weeks or two months.",
    markers: ["CK", "Myoglobin", "Creatinine / eGFR", "Sodium", "Cortisol", "hs-CRP", "Ferritin", "Secretory IgA"],
    cadence: "Before and 48h after each major event",
    priority: "core",
  },
  "single-leg-landing": {
    id: "single-leg-landing",
    name: "Single-Leg Landing Mechanics Screen",
    vendor: "Local Performance Lab",
    type: "performance",
    rationale:
      "You land on one leg repeatedly at multiples of body weight. Landing force asymmetry and knee valgus under fatigue are the measurable precursors to the injuries this sport produces.",
    markers: ["Single-leg landing force", "Knee valgus under fatigue", "Eccentric deceleration rate", "Hop test asymmetry", "Reactive strength index"],
    cadence: "Every 3 months",
    priority: "core",
  },
  "hydration-cramp": {
    id: "hydration-cramp",
    name: "Hydration, Sodium & Cramp Susceptibility Panel",
    vendor: "Precision Fuel & Hydration",
    type: "performance",
    rationale:
      "Cramping in your sport is a fluid and sodium balance problem with an individual signature. Sweat testing plus electrolyte handling turns cramp management from folklore into a protocol.",
    markers: ["Sweat sodium concentration", "Sweat rate", "Serum sodium", "Potassium / Magnesium", "Plasma volume", "Urine specific gravity"],
    cadence: "Preseason and before hot competition blocks",
    priority: "core",
  },
}

/** Panels every athlete gets, regardless of sport. */
const BASE_PANELS: PanelRecommendation[] = [
  {
    id: "athlete-baseline",
    name: "Athlete Baseline Blood Panel",
    vendor: "Quest Diagnostics",
    type: "blood",
    rationale: "Establishes your metabolic, hematologic and inflammatory baseline before we change anything.",
    markers: ["CBC with differential", "CMP", "Ferritin", "hs-CRP", "Vitamin D", "Lipid panel with ApoB", "TSH"],
    cadence: "Every 3-4 months",
    priority: "core",
    source: "Every athlete",
  },
  {
    id: "performance-genomics",
    name: "Performance Genomics Panel",
    vendor: "Nebula Genomics",
    type: "genetic",
    rationale:
      "Genetics are fixed, so this is a one-time test that permanently shapes your training, recovery windows and nutrition constraints.",
    markers: ["ACTN3", "ACE", "IL-6", "PPARGC1A", "MTHFR", "HLA-DQ2.5 / DQ8", "CYP1A2", "COL5A1"],
    cadence: "Once",
    priority: "core",
    source: "Every athlete",
  },
]

/** Human-readable label for each demand tag, used as the panel's `source`. */
export const TAG_LABELS: Record<DemandTag, string> = {
  "throwing-arm": "Overhead throwing load",
  collision: "Repeated collision",
  "weight-class": "Weight class / cutting",
  "jump-load": "Jump and landing volume",
  "speed-hamstring": "Max velocity sprinting",
  cognitive: "Decision speed under pressure",
  heat: "Heat and humidity exposure",
  hypoxia: "Altitude / hypoxic exposure",
  "bone-load": "Repetitive bone loading",
  grip: "Grip and forearm isometrics",
  "spine-extension": "Lumbar extension load",
  "overhead-shoulder": "Overhead shoulder load",
  leanness: "Leanness / aesthetic pressure",
  rotational: "Unilateral rotational power",
  "vision-tracking": "Visual tracking demand",
  vibration: "Hand-arm vibration",
  "cold-airway": "Cold air ventilation",
  "pool-airway": "Chlorine airway exposure",
  "aerobic-max": "Aerobic ceiling",
  anaerobic: "Glycolytic / anaerobic load",
  mass: "High body mass",
  "travel-circadian": "Travel and circadian disruption",
  "gi-fueling": "In-competition fueling",
  hormonal: "Hormonal recovery status",
  asymmetry: "Structural asymmetry",
  "mat-skin": "Mat / skin contact exposure",
  "fine-motor": "Fine motor precision",
  reaction: "Reaction latency",
  "breath-hold": "Breath-hold / apnea",
  "ultra-depletion": "Multi-hour depletion",
  "single-leg-landing": "Single-leg landing load",
  "hydration-cramp": "Sodium and cramp risk",
}

/**
 * Builds the panel set for one specific athlete: sport dossier plus the exact
 * position they play. Tags are deduplicated and ordered so core panels lead.
 */
export function buildPanels(sport: Sport, position: Position): PanelRecommendation[] {
  const panels: PanelRecommendation[] = [...BASE_PANELS]
  const seen = new Set(panels.map((p) => p.id))

  for (const tag of position.tags) {
    const template = TAG_PANELS[tag]
    if (!template || seen.has(template.id)) continue
    seen.add(template.id)
    panels.push({ ...template, source: `${position.label} — ${TAG_LABELS[tag]}` })
  }

  const priorityRank = { core: 0, recommended: 1, optional: 2 }
  return panels.sort((a, b) => priorityRank[a.priority] - priorityRank[b.priority])
}

export function getTagPanel(tag: DemandTag) {
  return TAG_PANELS[tag]
}
