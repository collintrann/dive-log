"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Activity } from "lucide-react"
import type { Dive } from "@/lib/types"
import {
  getPressureGroup,
  getNDL,
  type PressureGroup,
} from "@/lib/naui-tables"

interface NitrogenInfoProps {
  dive: Dive
}

function groupIndex(g: PressureGroup): number {
  return g.charCodeAt(0) - "A".charCodeAt(0)
}

function groupColor(group: PressureGroup | null): string {
  if (!group) return "text-muted-foreground"
  const idx = groupIndex(group)
  if (idx <= 2) return "text-emerald-600"
  if (idx <= 5) return "text-amber-600"
  if (idx <= 8) return "text-orange-600"
  return "text-red-600"
}

function groupBg(group: PressureGroup | null): string {
  if (!group) return "bg-muted"
  const idx = groupIndex(group)
  if (idx <= 2) return "bg-emerald-500/15"
  if (idx <= 5) return "bg-amber-500/15"
  if (idx <= 8) return "bg-orange-500/15"
  return "bg-red-500/15"
}

export function NitrogenInfo({ dive }: NitrogenInfoProps) {
  const group = getPressureGroup(dive.maxDepth, dive.duration)
  const ndl = getNDL(dive.maxDepth)

  if (!group) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Activity className="size-5" />
            NAUI Dive Table
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Depth exceeds standard NAUI recreational dive table range (max 40m).
          </p>
        </CardContent>
      </Card>
    )
  }

  const remainingNDL = ndl !== null ? ndl - dive.duration : null
  const percentUsed = ndl !== null ? Math.round((dive.duration / ndl) * 100) : null

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Activity className="size-5" />
          NAUI Dive Table
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex items-center gap-6">
          {/* Pressure group letter */}
          <div className="flex flex-col items-center gap-1">
            <div
              className={`flex size-14 items-center justify-center rounded-xl font-bold text-2xl ${groupBg(group)} ${groupColor(group)}`}
            >
              {group}
            </div>
            <span className="text-xs text-muted-foreground">End-of-dive group</span>
          </div>

          <Separator orientation="vertical" className="h-14" />

          {/* Stats */}
          <div className="flex flex-col gap-2 flex-1">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">No-deco limit (NDL)</span>
              <span className="font-medium">{ndl} min</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Actual bottom time</span>
              <span className="font-medium">{dive.duration} min</span>
            </div>
            {remainingNDL !== null && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">NDL margin</span>
                <Badge
                  variant={remainingNDL <= 5 ? "destructive" : "outline"}
                  className="text-xs"
                >
                  {remainingNDL > 0 ? `+${remainingNDL} min` : `${remainingNDL} min`}
                </Badge>
              </div>
            )}
          </div>
        </div>

        {/* NDL usage bar */}
        {percentUsed !== null && (
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>NDL usage</span>
              <span>{Math.min(percentUsed, 100)}%</span>
            </div>
            <div className="h-2 rounded-full bg-muted overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${
                  percentUsed >= 90
                    ? "bg-red-500"
                    : percentUsed >= 70
                      ? "bg-amber-500"
                      : "bg-emerald-500"
                }`}
                style={{ width: `${Math.min(percentUsed, 100)}%` }}
              />
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
