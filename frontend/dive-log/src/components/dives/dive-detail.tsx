"use client"

import { useRouter } from "next/navigation"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {
  ArrowDown,
  ArrowLeft,
  Clock,
  Eye,
  Gauge,
  MapPin,
  Star,
  Thermometer,
  Trash2,
  Users,
  Waves,
  Wind,
} from "lucide-react"
import type { Dive } from "@/lib/types"
import { deleteDive } from "@/lib/dive-store"
import { format, parseISO } from "date-fns"
import { toast } from "sonner"
import { NitrogenInfo } from "@/components/dives/nitrogen-info"
import { useUnits } from "@/lib/units-context"

interface DiveDetailProps {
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

const currentLabels: Record<string, string> = {
  none: "None",
  light: "Light",
  moderate: "Moderate",
  strong: "Strong",
}

const visibilityLabels: Record<string, string> = {
  poor: "Poor",
  fair: "Fair",
  good: "Good",
  excellent: "Excellent",
}

export function DiveDetail({ dive }: DiveDetailProps) {
  const router = useRouter()
  const { fmtDepth, fmtTemp } = useUnits()

  function handleDelete() {
    deleteDive(dive.id)
    toast.success("Dive deleted")
    router.push("/dives")
  }

  const airConsumed = dive.startPsi - dive.endPsi

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <Button variant="ghost" size="sm" asChild className="-ml-2 mb-1 w-fit">
            <Link href="/dives">
              <ArrowLeft className="size-4 mr-1" />
              Back to dives
            </Link>
          </Button>
          <h1 className="text-2xl font-bold tracking-tight text-balance">{dive.diveSite}</h1>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="size-4" />
            <span>{dive.location}</span>
            <span>-</span>
            <span>{format(parseISO(dive.date), "MMMM d, yyyy")}</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant="outline">{diveTypeLabels[dive.diveType]}</Badge>
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`size-4 ${
                    s <= dive.rating
                      ? "fill-chart-4 text-chart-4"
                      : "fill-none text-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
              <Trash2 className="size-4 mr-1" />
              Delete
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete this dive?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete your log for {dive.diveSite} on{" "}
                {format(parseISO(dive.date), "MMM d, yyyy")}. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
        <StatCard icon={ArrowDown} label="Max Depth" value={fmtDepth(dive.maxDepth)} />
        <StatCard icon={Clock} label="Duration" value={`${dive.duration} min`} />
        <StatCard icon={Thermometer} label="Water Temp" value={fmtTemp(dive.waterTemp)} />
        <StatCard icon={Eye} label="Visibility" value={visibilityLabels[dive.visibility]} />
        <StatCard icon={Wind} label="Current" value={currentLabels[dive.current]} />
        <StatCard icon={Waves} label="Air Used" value={airConsumed > 0 ? `${airConsumed} PSI` : "--"} />
      </div>

      {/* Air Details */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gauge className="size-5" />
            Air Pressure
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div>
              <p className="text-sm text-muted-foreground">Start</p>
              <p className="text-lg font-semibold">{dive.startPsi} PSI</p>
            </div>
            <div className="flex-1">
              <div className="h-3 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary to-secondary transition-all"
                  style={{
                    width: `${dive.startPsi > 0 ? (dive.endPsi / dive.startPsi) * 100 : 0}%`,
                  }}
                />
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">End</p>
              <p className="text-lg font-semibold">{dive.endPsi} PSI</p>
            </div>
          </div>
          {airConsumed > 0 && (
            <p className="text-sm text-muted-foreground mt-2">
              Total air consumed: {airConsumed} PSI
              {dive.duration > 0 && (
                <> ({Math.round(airConsumed / dive.duration)} PSI/min)</>
              )}
            </p>
          )}
        </CardContent>
      </Card>

      {/* NAUI Nitrogen Info */}
      <NitrogenInfo dive={dive} />

      {/* Buddies */}
      {dive.buddies.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="size-5" />
              Dive Buddies
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {dive.buddies.map((buddy) => (
                <Badge key={buddy} variant="secondary" className="px-3 py-1.5 text-sm">
                  {buddy}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Photos */}
      {dive.photos.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Photos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {dive.photos.map((photo, i) => (
                <div key={i} className="aspect-square overflow-hidden rounded-lg border">
                  <img
                    src={photo}
                    alt={`Dive photo ${i + 1}`}
                    className="size-full object-cover"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Notes */}
      {dive.notes && (
        <Card>
          <CardHeader>
            <CardTitle>Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{dive.notes}</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function StatCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
}) {
  return (
    <Card>
      <CardContent className="flex flex-col items-center justify-center p-4 text-center">
        <Icon className="size-5 text-muted-foreground mb-1" />
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-lg font-bold">{value}</p>
      </CardContent>
    </Card>
  )
}
