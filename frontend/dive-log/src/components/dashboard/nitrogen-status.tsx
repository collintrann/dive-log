"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calculator } from "lucide-react"
import type { Dive } from "@/lib/types"
import {
  computeNitrogenStatus,
  formatMinutesHM,
  type PressureGroup,
  TABLE_DEPTHS,
  getANDL,
} from "@/lib/naui-tables"
import { useUnits } from "@/lib/units-context"

interface NitrogenStatusProps {
  dives: Dive[]
}

function groupIndex(g: PressureGroup): number {
  return g.charCodeAt(0) - "A".charCodeAt(0)
}

function groupColor(group: PressureGroup | null): string {
  if (!group) return "text-muted-foreground"
  const idx = groupIndex(group)
  if (idx <= 2) return "text-emerald-600"  // A-C: low
  if (idx <= 5) return "text-amber-600"    // D-F: moderate
  if (idx <= 8) return "text-orange-600"   // G-I: elevated
  return "text-red-600"                    // J-L: high
}

function groupBg(group: PressureGroup | null): string {
  if (!group) return "bg-muted"
  const idx = groupIndex(group)
  if (idx <= 2) return "bg-emerald-500/15"
  if (idx <= 5) return "bg-amber-500/15"
  if (idx <= 8) return "bg-orange-500/15"
  return "bg-red-500/15"
}

function statusLabel(group: PressureGroup | null): string {
  if (!group || group === "A") return "Fully off-gassed"
  const idx = groupIndex(group)
  if (idx <= 2) return "Low residual N2"
  if (idx <= 5) return "Moderate residual N2"
  if (idx <= 8) return "Elevated residual N2"
  return "High residual N2"
}

export function NitrogenStatus({ dives }: NitrogenStatusProps) {
  const { fmtDepth } = useUnits()
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 60_000)
    return () => clearInterval(interval)
  }, [])

  // Find the most recent dive to compute current nitrogen status
  const sorted = [...dives].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  )
  const lastDive = sorted[0]

  if (!lastDive) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            N2 Pressure Group
          </CardTitle>
          <CardDescription>Log a dive to see your nitrogen status</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  // Estimate dive end time: dive date + duration
  const diveStart = new Date(lastDive.date)
  const diveEnd = new Date(diveStart.getTime() + lastDive.duration * 60_000)

  const status = computeNitrogenStatus(lastDive.maxDepth, lastDive.duration, diveEnd, now)

  // Build quick repeat-dive limits for a few common depths
  const quickLimits = TABLE_DEPTHS.filter((d) => d <= 30)
    .map((depth) => {
      if (!status.currentGroup) return null
      const andl = getANDL(depth, status.currentGroup)
      return andl !== null ? { depth, andl } : null
    })
    .filter(Boolean) as { depth: number; andl: number }[]

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-base">
              N2 Pressure Group
            </CardTitle>
            <CardDescription className="mt-1">
              Based on your last dive at {lastDive.diveSite}
            </CardDescription>
          </div>
          <div
            className={`flex size-12 items-center justify-center rounded-xl font-bold text-xl ${groupBg(status.currentGroup)} ${groupColor(status.currentGroup)}`}
          >
            {status.currentGroup ?? "--"}
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {/* Status bar */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between text-sm">
            <span className={`font-medium ${groupColor(status.currentGroup)}`}>
              {statusLabel(status.currentGroup)}
            </span>
            <span className="text-muted-foreground">
              SI: {formatMinutesHM(status.surfaceIntervalMin)}
            </span>
          </div>
          {/* Visual degas progress bar */}
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-secondary to-primary transition-all duration-500"
              style={{
                width: `${status.currentGroup === "A" ? 100 : Math.max(5, 100 - groupIndex(status.currentGroup!) * 9)}%`,
              }}
            />
          </div>
          {status.minutesToFullDegas !== null && status.minutesToFullDegas > 0 ? (
            <p className="text-xs text-muted-foreground">
              Full off-gas in ~{formatMinutesHM(status.minutesToFullDegas)}
            </p>
          ) : (
            <p className="text-xs text-muted-foreground">
              You are fully off-gassed
            </p>
          )}
        </div>

        {/* Quick repeat-dive limits */}
        {status.currentGroup && status.currentGroup !== "A" && quickLimits.length > 0 && (
          <div className="flex flex-col gap-2">
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Max bottom time if you dive now
            </p>
            <div className="flex flex-wrap gap-2">
              {quickLimits.map((l) => (
                <Badge
                  key={l.depth}
                  variant="outline"
                  className="gap-1.5 px-2.5 py-1 text-xs font-normal"
                >
                  <span className="font-semibold">{fmtDepth(l.depth)}</span>
                  <span className="text-muted-foreground">{l.andl} min</span>
                </Badge>
              ))}
            </div>
          </div>
        )}

        <Button variant="outline" size="sm" asChild className="w-fit mt-1">
          <Link href="/planner">
            <Calculator className="size-4 mr-1.5" />
            Dive Planner
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}
