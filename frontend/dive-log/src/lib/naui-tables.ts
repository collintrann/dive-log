/**
 * NAUI Recreational Dive Tables
 *
 * Table 1 – End-of-dive pressure group for single dives (depth in meters → max bottom times per group A–L)
 * Table 2 – Surface interval credit (pressure group in → time range → pressure group out)
 * Table 3 – Repetitive dive (residual nitrogen time in minutes for a given depth and pressure group)
 *
 * Depths are in metres (NAUI metric table). Times in minutes.
 */

// ---------------------------------------------------------------------------
// Table 1 – End-of-Dive Letter Group
// Each row: [depth_m, [maxTime_A, maxTime_B, ... maxTime_L]]
// If bottom time <= entry n, group = GROUPS[n].
// ---------------------------------------------------------------------------

const GROUPS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"] as const
export type PressureGroup = (typeof GROUPS)[number]

interface Table1Row {
  depth: number // metres
  limits: number[] // cumulative max bottom-time per group (A → L)
  ndl: number // no-decompression limit = last entry
}

// NAUI metric table 1 data
const TABLE_1: Table1Row[] = [
  { depth: 12, limits: [5, 15, 25, 30, 40, 50, 70, 80, 100, 110, 130, 130], ndl: 130 },
  { depth: 15, limits: [5, 15, 25, 30, 40, 50, 60, 70, 80, 80],             ndl: 80 },
  { depth: 18, limits: [5, 15, 20, 25, 30, 40, 50, 55, 55],                 ndl: 55 },
  { depth: 21, limits: [5, 10, 15, 20, 25, 30, 35, 40, 40],                 ndl: 40 },
  { depth: 24, limits: [5, 10, 15, 20, 25, 30, 30],                         ndl: 30 },
  { depth: 27, limits: [5, 10, 12, 15, 20, 25, 25],                         ndl: 25 },
  { depth: 30, limits: [5, 7, 10, 15, 20, 20],                              ndl: 20 },
  { depth: 33, limits: [5, 7, 10, 13, 15, 15],                              ndl: 15 },
  { depth: 36, limits: [5, 7, 10, 10],                                      ndl: 10 },
  { depth: 40, limits: [5, 7, 8, 8],                                        ndl: 8 },
]

// ---------------------------------------------------------------------------
// Table 2 – Surface Interval Credit
// Maps (starting group, surface interval in minutes) → new group
// Each entry: [minMinutes, maxMinutes, resultGroup]
// ---------------------------------------------------------------------------

interface SIEntry {
  min: number // minutes
  max: number // minutes (Infinity = open)
  group: PressureGroup
}

// The NAUI surface interval table is complex — we model it as a function.
// Surface interval times (hours:minutes) that drop you one letter per period.
// Approximate NAUI degas schedule (minutes to drop from group → group A / full degas):
const SURFACE_INTERVAL_MAP: Record<PressureGroup, SIEntry[]> = {
  A: [{ min: 0, max: Infinity, group: "A" }],
  B: [
    { min: 0, max: 47, group: "B" },
    { min: 48, max: Infinity, group: "A" },
  ],
  C: [
    { min: 0, max: 20, group: "C" },
    { min: 21, max: 69, group: "B" },
    { min: 70, max: Infinity, group: "A" },
  ],
  D: [
    { min: 0, max: 21, group: "D" },
    { min: 22, max: 49, group: "C" },
    { min: 50, max: 98, group: "B" },
    { min: 99, max: Infinity, group: "A" },
  ],
  E: [
    { min: 0, max: 24, group: "E" },
    { min: 25, max: 51, group: "D" },
    { min: 52, max: 79, group: "C" },
    { min: 80, max: 128, group: "B" },
    { min: 129, max: Infinity, group: "A" },
  ],
  F: [
    { min: 0, max: 24, group: "F" },
    { min: 25, max: 49, group: "E" },
    { min: 50, max: 73, group: "D" },
    { min: 74, max: 99, group: "C" },
    { min: 100, max: 148, group: "B" },
    { min: 149, max: Infinity, group: "A" },
  ],
  G: [
    { min: 0, max: 25, group: "G" },
    { min: 26, max: 54, group: "F" },
    { min: 55, max: 79, group: "E" },
    { min: 80, max: 104, group: "D" },
    { min: 105, max: 129, group: "C" },
    { min: 130, max: 178, group: "B" },
    { min: 179, max: Infinity, group: "A" },
  ],
  H: [
    { min: 0, max: 28, group: "H" },
    { min: 29, max: 56, group: "G" },
    { min: 57, max: 82, group: "F" },
    { min: 83, max: 108, group: "E" },
    { min: 109, max: 133, group: "D" },
    { min: 134, max: 159, group: "C" },
    { min: 160, max: 208, group: "B" },
    { min: 209, max: Infinity, group: "A" },
  ],
  I: [
    { min: 0, max: 31, group: "I" },
    { min: 32, max: 59, group: "H" },
    { min: 60, max: 88, group: "G" },
    { min: 89, max: 114, group: "F" },
    { min: 115, max: 140, group: "E" },
    { min: 141, max: 166, group: "D" },
    { min: 167, max: 192, group: "C" },
    { min: 193, max: 241, group: "B" },
    { min: 242, max: Infinity, group: "A" },
  ],
  J: [
    { min: 0, max: 34, group: "J" },
    { min: 35, max: 62, group: "I" },
    { min: 63, max: 91, group: "H" },
    { min: 92, max: 118, group: "G" },
    { min: 119, max: 145, group: "F" },
    { min: 146, max: 172, group: "E" },
    { min: 173, max: 199, group: "D" },
    { min: 200, max: 226, group: "C" },
    { min: 227, max: 276, group: "B" },
    { min: 277, max: Infinity, group: "A" },
  ],
  K: [
    { min: 0, max: 37, group: "K" },
    { min: 38, max: 65, group: "J" },
    { min: 66, max: 94, group: "I" },
    { min: 95, max: 121, group: "H" },
    { min: 122, max: 149, group: "G" },
    { min: 150, max: 176, group: "F" },
    { min: 177, max: 203, group: "E" },
    { min: 204, max: 231, group: "D" },
    { min: 232, max: 258, group: "C" },
    { min: 259, max: 307, group: "B" },
    { min: 308, max: Infinity, group: "A" },
  ],
  L: [
    { min: 0, max: 40, group: "L" },
    { min: 41, max: 68, group: "K" },
    { min: 69, max: 97, group: "J" },
    { min: 98, max: 124, group: "I" },
    { min: 125, max: 152, group: "H" },
    { min: 153, max: 179, group: "G" },
    { min: 180, max: 206, group: "F" },
    { min: 207, max: 234, group: "E" },
    { min: 235, max: 261, group: "D" },
    { min: 262, max: 289, group: "C" },
    { min: 290, max: 339, group: "B" },
    { min: 340, max: Infinity, group: "A" },
  ],
}

// ---------------------------------------------------------------------------
// Table 3 – Residual Nitrogen Time (RNT) for repetitive dives
// [depth_m, { group: RNT_minutes }]
// ---------------------------------------------------------------------------

const TABLE_3: Record<number, Partial<Record<PressureGroup, number>>> = {
  12: { A: 7, B: 17, C: 25, D: 37, E: 49, F: 61, G: 73, H: 87, I: 101, J: 116, K: 138 },
  15: { A: 6, B: 13, C: 21, D: 29, E: 38, F: 47, G: 56, H: 66, I: 76, J: 87 },
  18: { A: 5, B: 11, C: 17, D: 24, E: 30, F: 36, G: 44, H: 52, I: 61 },
  21: { A: 4, B: 9, C: 15, D: 20, E: 26, F: 31, G: 37, H: 43, I: 50 },
  24: { A: 4, B: 8, C: 12, D: 17, E: 22, F: 27, G: 33 },
  27: { A: 3, B: 7, C: 11, D: 15, E: 19, F: 24, G: 30 },
  30: { A: 3, B: 6, C: 10, D: 13, E: 17, F: 22 },
  33: { A: 3, B: 6, C: 9, D: 12, E: 15, F: 19 },
  36: { A: 3, B: 6, C: 9, D: 12 },
  40: { A: 3, B: 5, C: 8, D: 11 },
}

// ---------------------------------------------------------------------------
// Helper: find the table row for a given depth (round UP to next row)
// ---------------------------------------------------------------------------

function findDepthRow(depth: number): Table1Row | null {
  for (const row of TABLE_1) {
    if (depth <= row.depth) return row
  }
  return null
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Get the pressure group letter after a single dive.
 */
export function getPressureGroup(depthM: number, bottomTimeMin: number): PressureGroup | null {
  const row = findDepthRow(depthM)
  if (!row) return null // depth exceeds table
  for (let i = 0; i < row.limits.length; i++) {
    if (bottomTimeMin <= row.limits[i]) {
      return GROUPS[i]
    }
  }
  // exceeded NDL
  return GROUPS[row.limits.length - 1]
}

/**
 * Get the no-decompression limit for a given depth.
 */
export function getNDL(depthM: number): number | null {
  const row = findDepthRow(depthM)
  return row ? row.ndl : null
}

/**
 * Get the new pressure group after a surface interval.
 */
export function getGroupAfterSI(startGroup: PressureGroup, surfaceIntervalMin: number): PressureGroup {
  const entries = SURFACE_INTERVAL_MAP[startGroup]
  for (const entry of entries) {
    if (surfaceIntervalMin >= entry.min && surfaceIntervalMin <= entry.max) {
      return entry.group
    }
  }
  return "A" // fully degassed
}

/**
 * Get residual nitrogen time (RNT) for a repetitive dive.
 */
export function getRNT(depthM: number, currentGroup: PressureGroup): number | null {
  const roundedDepth = getTableDepth(depthM)
  if (!roundedDepth) return null
  const depthEntry = TABLE_3[roundedDepth]
  if (!depthEntry) return null
  return depthEntry[currentGroup] ?? null
}

/**
 * Get the table depth (rounds up to next available depth row).
 */
function getTableDepth(depthM: number): number | null {
  for (const row of TABLE_1) {
    if (depthM <= row.depth) return row.depth
  }
  return null
}

/**
 * Get adjusted no-decompression limit for a repetitive dive.
 * ANDL = NDL - RNT
 */
export function getANDL(depthM: number, currentGroup: PressureGroup): number | null {
  const ndl = getNDL(depthM)
  if (ndl === null) return null
  const rnt = getRNT(depthM, currentGroup)
  if (rnt === null) {
    // Group has no RNT for this depth — either the group is too high for this depth, or group A at shallow depth
    // If group is A and no entry, RNT is 0
    if (currentGroup === "A") return ndl
    return null // group too saturated for this depth
  }
  const andl = ndl - rnt
  return andl > 0 ? andl : 0
}

/**
 * Full calculation: given a dive log, compute the end-of-dive pressure group,
 * and the current pressure group based on surface interval since the dive.
 */
export function computeNitrogenStatus(
  depthM: number,
  bottomTimeMin: number,
  diveEndTime: Date,
  now: Date = new Date()
): {
  endOfDiveGroup: PressureGroup | null
  surfaceIntervalMin: number
  currentGroup: PressureGroup | null
  minutesToFullDegas: number | null
} {
  const endGroup = getPressureGroup(depthM, bottomTimeMin)
  if (!endGroup) {
    return {
      endOfDiveGroup: null,
      surfaceIntervalMin: 0,
      currentGroup: null,
      minutesToFullDegas: null,
    }
  }

  const surfaceIntervalMin = Math.max(0, Math.floor((now.getTime() - diveEndTime.getTime()) / 60000))
  const currentGroup = getGroupAfterSI(endGroup, surfaceIntervalMin)

  // Calculate minutes until full degas (reach group A)
  let minutesToFullDegas: number | null = null
  if (currentGroup !== "A") {
    const entries = SURFACE_INTERVAL_MAP[endGroup]
    const lastEntry = entries[entries.length - 1]
    if (lastEntry) {
      minutesToFullDegas = Math.max(0, lastEntry.min - surfaceIntervalMin)
    }
  }

  return {
    endOfDiveGroup: endGroup,
    surfaceIntervalMin,
    currentGroup,
    minutesToFullDegas,
  }
}

/**
 * Plan a repetitive dive: given current group, planned depth, compute max bottom time and RNT.
 */
export function planRepetitiveDive(
  currentGroup: PressureGroup,
  plannedDepthM: number
): {
  rnt: number | null
  andl: number | null
  ndl: number | null
  endGroup: PressureGroup | null
} {
  const ndl = getNDL(plannedDepthM)
  const rnt = getRNT(plannedDepthM, currentGroup)
  const andl = getANDL(plannedDepthM, currentGroup)

  // If they dive for the full ANDL, what end-of-dive group?
  let endGroup: PressureGroup | null = null
  if (andl !== null && rnt !== null) {
    const totalBottomTime = andl + rnt
    endGroup = getPressureGroup(plannedDepthM, totalBottomTime)
  }

  return { rnt, andl, ndl, endGroup }
}

/** All possible pressure groups */
export const ALL_GROUPS = [...GROUPS]

/** All table depths */
export const TABLE_DEPTHS = TABLE_1.map((r) => r.depth)

/**
 * Format minutes into hours and minutes display string.
 */
export function formatMinutesHM(totalMin: number): string {
  if (totalMin < 60) return `${totalMin}min`
  const h = Math.floor(totalMin / 60)
  const m = totalMin % 60
  return m > 0 ? `${h}h ${m}min` : `${h}h`
}
