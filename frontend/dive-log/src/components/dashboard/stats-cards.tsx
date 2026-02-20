"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Gauge, Clock, ArrowDown, Eye } from "lucide-react"
import type { Dive } from "@/lib/types"

interface StatsCardsProps {
  dives: Dive[]
}

export function StatsCards({ dives }: StatsCardsProps) {
  const totalDives = dives.length
  const totalMinutes = dives.reduce((sum, d) => sum + d.duration, 0)
  const totalHours = Math.round((totalMinutes / 60) * 10) / 10
  const deepest = dives.length > 0 ? Math.max(...dives.map((d) => d.maxDepth)) : 0
  const avgVis =
    dives.length > 0
      ? Math.round(dives.reduce((sum, d) => sum + d.visibility, 0) / dives.length)
      : 0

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
      value: deepest,
      unit: "meters",
      icon: ArrowDown,
    },
    {
      title: "Avg. Visibility",
      value: avgVis,
      unit: "meters",
      icon: Eye,
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
