"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowDown, Clock, MapPin, Star } from "lucide-react"
import type { Dive } from "@/lib/types"
import { format, parseISO } from "date-fns"

interface RecentDivesProps {
  dives: Dive[]
}

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`size-3 ${
            i < rating
              ? "fill-chart-4 text-chart-4"
              : "fill-none text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  )
}

export function RecentDives({ dives }: RecentDivesProps) {
  const recent = dives
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Dives</CardTitle>
        <CardDescription>Your last {recent.length} logged dives</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {recent.map((dive) => (
          <Link
            key={dive.id}
            href={`/dives/${dive.id}`}
            className="flex items-center gap-4 rounded-lg border p-3 transition-colors hover:bg-accent"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ArrowDown className="size-5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-medium truncate">{dive.diveSite}</h4>
                <RatingStars rating={dive.rating} />
              </div>
              <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="size-3" />
                  {dive.location}
                </span>
                <span>{format(parseISO(dive.date), "MMM d, yyyy")}</span>
              </div>
            </div>
            <div className="hidden shrink-0 sm:flex items-center gap-3 text-xs text-muted-foreground">
              <Badge variant="secondary" className="gap-1 font-normal">
                <ArrowDown className="size-3" />
                {dive.maxDepth}m
              </Badge>
              <Badge variant="secondary" className="gap-1 font-normal">
                <Clock className="size-3" />
                {dive.duration}min
              </Badge>
            </div>
          </Link>
        ))}
      </CardContent>
    </Card>
  )
}
