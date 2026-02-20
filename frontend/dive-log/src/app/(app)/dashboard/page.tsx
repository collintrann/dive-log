"use client"

import { useEffect, useState } from "react"
import { StatsCards } from "@/components/dashboard/stats-cards"
import { DepthChart } from "@/components/dashboard/depth-chart"
import { RecentDives } from "@/components/dashboard/recent-dives"
import { NitrogenStatus } from "@/components/dashboard/nitrogen-status"
import { getDives } from "@/lib/dive-store"
import type { Dive } from "@/lib/types"

export default function DashboardPage() {
  const [dives, setDives] = useState<Dive[]>([])

  useEffect(() => {
    setDives(getDives())
  }, [])

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-balance">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back. Here is an overview of your diving activity.
        </p>
      </div>
      <StatsCards dives={dives} />
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <DepthChart dives={dives} />
        </div>
        <div className="lg:col-span-2">
          <NitrogenStatus dives={dives} />
        </div>
      </div>
      <RecentDives dives={dives} />
    </div>
  )
}
