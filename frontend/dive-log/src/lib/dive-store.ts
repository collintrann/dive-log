import type { Dive } from "./types"
import { mockDives, mockUsers, currentUser } from "./mock-data"
import type { DiveUser } from "./types"

const DIVES_KEY = "divelog_dives"
const SEEDED_KEY = "divelog_seeded_v2"

function seed() {
  if (typeof window === "undefined") return
  if (localStorage.getItem(SEEDED_KEY)) return
  localStorage.setItem(DIVES_KEY, JSON.stringify(mockDives))
  localStorage.setItem(SEEDED_KEY, "true")
}

export function getDives(): Dive[] {
  if (typeof window === "undefined") return []
  seed()
  try {
    const raw = localStorage.getItem(DIVES_KEY)
    return raw ? (JSON.parse(raw) as Dive[]) : []
  } catch {
    return []
  }
}

export function getDive(id: string): Dive | undefined {
  return getDives().find((d) => d.id === id)
}

export function addDive(dive: Dive): void {
  const dives = getDives()
  dives.unshift(dive)
  localStorage.setItem(DIVES_KEY, JSON.stringify(dives))
}

export function updateDive(id: string, updates: Partial<Dive>): void {
  const dives = getDives().map((d) =>
    d.id === id ? { ...d, ...updates } : d
  )
  localStorage.setItem(DIVES_KEY, JSON.stringify(dives))
}

export function deleteDive(id: string): void {
  const dives = getDives().filter((d) => d.id !== id)
  localStorage.setItem(DIVES_KEY, JSON.stringify(dives))
}

export function getUsers(): DiveUser[] {
  return mockUsers
}

export function getCurrentUser(): DiveUser {
  return currentUser
}
