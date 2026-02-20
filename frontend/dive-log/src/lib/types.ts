export type DiveType =
  | "recreational"
  | "deep"
  | "drift"
  | "night"
  | "wreck"
  | "cave"
  | "shore"

export type CurrentStrength = "none" | "light" | "moderate" | "strong"

export type Visibility = "poor" | "fair" | "good" | "excellent"

export interface Dive {
  id: string
  date: string
  diveSite: string
  location: string
  diveType: DiveType
  maxDepth: number       // meters
  duration: number       // minutes
  waterTemp: number      // celsius
  startPsi: number       // PSI
  endPsi: number         // PSI
  visibility: Visibility
  current: CurrentStrength
  notes: string
  rating: number         // 1-5
  buddies: string[]      // free-text buddy names
  photos: string[]       // base64 data URLs
  createdAt: string
}

export interface DiveUser {
  id: string
  name: string
  avatar: string
  certLevel: string
  totalDives: number
}
