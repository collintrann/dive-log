"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowDown, Clock, Thermometer, MapPin, Star, Users } from "lucide-react"
import type { Dive } from "@/lib/types"
import { format, parseISO } from "date-fns"
import { useUnits } from "@/lib/units-context"

interface DiveCardProps {
  dive: Dive
}

const diveTypeLabels: Record<string, string> = {
  recreational: "Recreational",
  deep: "Deep",
  drift: "Drift",
  night: "Night",
  wreck: "Wreck",
  cave: "Cave",
  shore: "Shore",
}

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`size-3.5 ${
            i < rating
              ? "fill-chart-4 text-chart-4"
              : "fill-none text-muted-foreground/30"
          }`}
        />
      ))}
    </div>
  )
}

export function DiveCard({ dive }: DiveCardProps) {
  const { fmtDepth, fmtTemp } = useUnits()

  return (
    <Link href={`/dives/${dive.id}`}>
      <Card className="transition-all hover:shadow-md hover:border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold truncate">{dive.diveSite}</h3>
                <Badge variant="outline" className="shrink-0 text-xs">
                  {diveTypeLabels[dive.diveType] || dive.diveType}
                </Badge>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                <MapPin className="size-3.5" />
                <span className="truncate">{dive.location}</span>
                <span className="mx-1">-</span>
                <span className="shrink-0">{format(parseISO(dive.date), "MMM d, yyyy")}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="gap-1 font-normal">
                  <ArrowDown className="size-3" />
                  {fmtDepth(dive.maxDepth)}
                </Badge>
                <Badge variant="secondary" className="gap-1 font-normal">
                  <Clock className="size-3" />
                  {dive.duration}min
                </Badge>
                <Badge variant="secondary" className="gap-1 font-normal">
                  <Thermometer className="size-3" />
                  {fmtTemp(dive.waterTemp)}
                </Badge>
                {dive.buddies.length > 0 && (
                  <Badge variant="secondary" className="gap-1 font-normal">
                    <Users className="size-3" />
                    {dive.buddies.length} {dive.buddies.length === 1 ? "buddy" : "buddies"}
                  </Badge>
                )}
              </div>
            </div>
            <div className="shrink-0 pt-1">
              <RatingStars rating={dive.rating} />
            </div>
          </div>
          {dive.notes && (
            <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
              {dive.notes}
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  )
}
