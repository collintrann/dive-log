"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Gauge, Clock, ArrowDown } from "lucide-react"
import type { Dive } from "@/lib/types"
import { useUnits } from "@/lib/units-context"

interface StatsCardsProps {
  dives: Dive[]
}

export function StatsCards({ dives }: StatsCardsProps) {
  const { displayDepth, depthUnit } = useUnits()

  const totalDives = dives.length
  const totalMinutes = dives.reduce((sum, d) => sum + d.duration, 0)
  const totalHours = Math.round((totalMinutes / 60) * 10) / 10
  const deepestM = dives.length > 0 ? Math.max(...dives.map((d) => d.maxDepth)) : 0

  const stats = [
    {
      title: "Total Dives",
      value: totalDives,
      unit: "dives",
      icon: Gauge,
    },
    {
      title: "Bottom Time",
      value: totalHours,
      unit: "hours",
      icon: Clock,
    },
    {
      title: "Deepest Dive",
      value: displayDepth(deepestM),
      unit: depthUnit,
      icon: ArrowDown,
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <stat.icon className="size-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.unit}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
