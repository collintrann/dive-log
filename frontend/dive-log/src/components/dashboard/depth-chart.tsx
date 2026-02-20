"use client"

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import type { Dive } from "@/lib/types"
import { format, parseISO } from "date-fns"
import { useUnits } from "@/lib/units-context"

interface DepthChartProps {
  dives: Dive[]
}

export function DepthChart({ dives }: DepthChartProps) {
  const { displayDepth, depthUnit } = useUnits()

  const chartData = [...dives]
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .map((d) => ({
      date: format(parseISO(d.date), "MMM d"),
      depth: displayDepth(d.maxDepth),
      site: d.diveSite,
    }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Dive Depth Profile</CardTitle>
        <CardDescription>Max depth ({depthUnit}) across your recent dives</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="depthGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.45 0.15 240)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.65 0.12 195)" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                className="stroke-border"
              />
              <XAxis
                dataKey="date"
                className="text-xs fill-muted-foreground"
                tick={{ fontSize: 12 }}
              />
              <YAxis
                className="text-xs fill-muted-foreground"
                tick={{ fontSize: 12 }}
                label={{
                  value: `Depth (${depthUnit})`,
                  angle: -90,
                  position: "insideLeft",
                  className: "fill-muted-foreground",
                  style: { fontSize: 12 },
                }}
              />
              <Tooltip
                contentStyle={{
                  borderRadius: "0.75rem",
                  border: "1px solid oklch(0.90 0.015 220)",
                  backgroundColor: "oklch(0.995 0.003 220)",
                  color: "oklch(0.20 0.04 250)",
                }}
                formatter={(value: number) => [`${value}${depthUnit}`, "Max Depth"]}
              />
              <Area
                type="monotone"
                dataKey="depth"
                stroke="oklch(0.45 0.15 240)"
                strokeWidth={2}
                fill="url(#depthGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
