"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

export type Units = "metric" | "imperial"

interface UnitsContextValue {
  units: Units
  setUnits: (u: Units) => void
  depthUnit: string
  tempUnit: string
  displayDepth: (meters: number) => number
  displayTemp: (celsius: number) => number
  fmtDepth: (meters: number) => string
  fmtTemp: (celsius: number) => string
  toMeters: (displayVal: number) => number
  toCelsius: (displayVal: number) => number
}

const UnitsContext = createContext<UnitsContextValue | null>(null)

export function UnitsProvider({ children }: { children: ReactNode }) {
  const [units, setUnitsState] = useState<Units>("metric")

  useEffect(() => {
    const stored = localStorage.getItem("divelog_units")
    if (stored === "imperial" || stored === "metric") setUnitsState(stored)
  }, [])

  function setUnits(u: Units) {
    localStorage.setItem("divelog_units", u)
    setUnitsState(u)
  }

  const depthUnit = units === "metric" ? "m" : "ft"
  const tempUnit = units === "metric" ? "°C" : "°F"

  function displayDepth(meters: number): number {
    if (units === "imperial") return Math.round(meters * 3.28084 * 10) / 10
    return meters
  }

  function displayTemp(celsius: number): number {
    if (units === "imperial") return Math.round(((celsius * 9) / 5 + 32) * 10) / 10
    return celsius
  }

  function fmtDepth(meters: number): string {
    return `${displayDepth(meters)}${depthUnit}`
  }

  function fmtTemp(celsius: number): string {
    return `${displayTemp(celsius)}${tempUnit}`
  }

  function toMeters(val: number): number {
    return units === "imperial" ? val / 3.28084 : val
  }

  function toCelsius(val: number): number {
    return units === "imperial" ? ((val - 32) * 5) / 9 : val
  }

  return (
    <UnitsContext.Provider
      value={{ units, setUnits, depthUnit, tempUnit, displayDepth, displayTemp, fmtDepth, fmtTemp, toMeters, toCelsius }}
    >
      {children}
    </UnitsContext.Provider>
  )
}

export function useUnits(): UnitsContextValue {
  const ctx = useContext(UnitsContext)
  if (!ctx) throw new Error("useUnits must be used within UnitsProvider")
  return ctx
}
