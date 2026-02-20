"use client"

import { useState, useMemo, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  ArrowDown,
  ArrowRight,
  Clock,
  Timer,
  AlertTriangle,
  CheckCircle2,
  Info,
} from "lucide-react"
import {
  ALL_GROUPS,
  TABLE_DEPTHS,
  getPressureGroup,
  getNDL,
  getGroupAfterSI,
  planRepetitiveDive,
  formatMinutesHM,
  computeNitrogenStatus,
  type PressureGroup,
} from "@/lib/naui-tables"
import { getDives } from "@/lib/dive-store"
import { useUnits } from "@/lib/units-context"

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

export default function PlannerPage() {
  const { depthUnit, toMeters, fmtDepth, units } = useUnits()

  const [mode, setMode] = useState<"single" | "repetitive">("single")

  const [depth, setDepth] = useState(() => units === "imperial" ? 60 : 18)
  const [bottomTime, setBottomTime] = useState(30)

  const [startGroup, setStartGroup] = useState<PressureGroup>("D")
  const [surfaceInterval, setSurfaceInterval] = useState(60)
  const [repDepth, setRepDepth] = useState(() => units === "imperial" ? 60 : 18)

  const [autoDetected, setAutoDetected] = useState(false)

  useEffect(() => {
    const loaded = getDives()
    if (loaded.length > 0) {
      const sorted = [...loaded].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      )
      const lastDive = sorted[0]
      const diveEnd = new Date(
        new Date(lastDive.date).getTime() + lastDive.duration * 60_000
      )
      const status = computeNitrogenStatus(lastDive.maxDepth, lastDive.duration, diveEnd)
      if (status.currentGroup) {
        setStartGroup(status.currentGroup)
        setAutoDetected(true)
      }
    }
  }, [])

  // Depth state is in display units; convert to metres for NAUI lookups
  const depthM = toMeters(depth)
  const repDepthM = toMeters(repDepth)

  const singleResult = useMemo(() => {
    const group = getPressureGroup(depthM, bottomTime)
    const ndl = getNDL(depthM)
    return { group, ndl }
  }, [depthM, bottomTime])

  const repResult = useMemo(() => {
    const newGroup = getGroupAfterSI(startGroup, surfaceInterval)
    const plan = planRepetitiveDive(newGroup, repDepthM)
    return { newGroup, ...plan }
  }, [startGroup, surfaceInterval, repDepthM])

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-balance">Dive Planner</h1>
        <p className="text-muted-foreground">
          Plan your dives using NAUI recreational dive tables.
        </p>
      </div>

      {/* Mode tabs */}
      <div className="flex gap-2">
        <button
          onClick={() => setMode("single")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            mode === "single"
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-accent"
          }`}
        >
          Single Dive
        </button>
        <button
          onClick={() => setMode("repetitive")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            mode === "repetitive"
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-accent"
          }`}
        >
          Repetitive Dive
        </button>
      </div>

      {mode === "single" ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Dive Parameters</CardTitle>
              <CardDescription>Enter your planned depth and bottom time</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="single-depth">Max Depth ({depthUnit})</Label>
                <Input
                  id="single-depth"
                  type="number"
                  min={1}
                  value={depth}
                  onChange={(e) => setDepth(Number(e.target.value))}
                />
                <p className="text-xs text-muted-foreground">NAUI table range: {fmtDepth(12)}–{fmtDepth(40)}</p>
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="single-bt">Bottom Time (minutes)</Label>
                <Input
                  id="single-bt"
                  type="number"
                  min={1}
                  max={200}
                  value={bottomTime}
                  onChange={(e) => setBottomTime(Number(e.target.value))}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Results</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div className="flex items-center gap-6">
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={`flex size-16 items-center justify-center rounded-xl font-bold text-3xl ${groupBg(singleResult.group)} ${groupColor(singleResult.group)}`}
                  >
                    {singleResult.group ?? "--"}
                  </div>
                  <span className="text-xs text-muted-foreground">Pressure group</span>
                </div>
                <Separator orientation="vertical" className="h-16" />
                <div className="flex flex-col gap-2 flex-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-1.5">
                      <ArrowDown className="size-3.5" /> Depth
                    </span>
                    <span className="font-medium">{depth}{depthUnit}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-1.5">
                      <Clock className="size-3.5" /> Bottom time
                    </span>
                    <span className="font-medium">{bottomTime} min</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground flex items-center gap-1.5">
                      <Timer className="size-3.5" /> NDL at this depth
                    </span>
                    <span className="font-medium">
                      {singleResult.ndl !== null ? `${singleResult.ndl} min` : "N/A"}
                    </span>
                  </div>
                </div>
              </div>

              {singleResult.ndl !== null && bottomTime > singleResult.ndl && (
                <div className="flex items-start gap-2 rounded-lg bg-red-500/10 p-3 text-sm text-red-700">
                  <AlertTriangle className="size-4 mt-0.5 shrink-0" />
                  <span>
                    Bottom time exceeds the no-decompression limit of{" "}
                    <strong>{singleResult.ndl} min</strong> at this depth.
                  </span>
                </div>
              )}

              {singleResult.ndl !== null && bottomTime <= singleResult.ndl && (
                <div className="flex items-start gap-2 rounded-lg bg-emerald-500/10 p-3 text-sm text-emerald-700">
                  <CheckCircle2 className="size-4 mt-0.5 shrink-0" />
                  <span>
                    Within no-decompression limits. NDL margin:{" "}
                    <strong>+{singleResult.ndl - bottomTime} min</strong>
                  </span>
                </div>
              )}

              {!singleResult.group && (
                <div className="flex items-start gap-2 rounded-lg bg-muted p-3 text-sm text-muted-foreground">
                  <Info className="size-4 mt-0.5 shrink-0" />
                  <span>Depth exceeds the NAUI recreational dive table range ({fmtDepth(12)}–{fmtDepth(40)}).</span>
                </div>
              )}

              <div className="flex flex-col gap-2">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  NDL Quick Reference
                </p>
                <div className="grid grid-cols-5 gap-1.5">
                  {TABLE_DEPTHS.map((d) => {
                    const ndl = getNDL(d)
                    return (
                      <div
                        key={d}
                        className={`flex flex-col items-center rounded-lg border p-2 text-center transition-colors ${
                          d === (TABLE_DEPTHS.find((td) => depthM <= td) ?? 0)
                            ? "border-primary bg-primary/5"
                            : ""
                        }`}
                      >
                        <span className="text-xs font-semibold">{fmtDepth(d)}</span>
                        <span className="text-xs text-muted-foreground">{ndl} min</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Repetitive Dive Setup</CardTitle>
              <CardDescription>
                {autoDetected
                  ? "Starting group auto-detected from your last dive"
                  : "Enter your current pressure group and surface interval"}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="start-group">Starting Pressure Group</Label>
                <Select
                  value={startGroup}
                  onValueChange={(v) => {
                    setStartGroup(v as PressureGroup)
                    setAutoDetected(false)
                  }}
                >
                  <SelectTrigger id="start-group">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {ALL_GROUPS.map((g) => (
                      <SelectItem key={g} value={g}>
                        Group {g}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {autoDetected && (
                  <p className="text-xs text-secondary">Auto-detected from your most recent dive</p>
                )}
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="si">Surface Interval (minutes)</Label>
                <Input
                  id="si"
                  type="number"
                  min={0}
                  max={720}
                  value={surfaceInterval}
                  onChange={(e) => setSurfaceInterval(Number(e.target.value))}
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="rep-depth">Planned Depth ({depthUnit})</Label>
                <Input
                  id="rep-depth"
                  type="number"
                  min={1}
                  value={repDepth}
                  onChange={(e) => setRepDepth(Number(e.target.value))}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Repetitive Dive Plan</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-5">
              <div className="flex items-center justify-center gap-3">
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={`flex size-12 items-center justify-center rounded-xl font-bold text-xl ${groupBg(startGroup)} ${groupColor(startGroup)}`}
                  >
                    {startGroup}
                  </div>
                  <span className="text-[11px] text-muted-foreground">Before SI</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <ArrowRight className="size-5 text-muted-foreground" />
                  <span className="text-[11px] text-muted-foreground">
                    {formatMinutesHM(surfaceInterval)}
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div
                    className={`flex size-12 items-center justify-center rounded-xl font-bold text-xl ${groupBg(repResult.newGroup)} ${groupColor(repResult.newGroup)}`}
                  >
                    {repResult.newGroup}
                  </div>
                  <span className="text-[11px] text-muted-foreground">After SI</span>
                </div>
                {repResult.endGroup && (
                  <>
                    <div className="flex flex-col items-center gap-1">
                      <ArrowRight className="size-5 text-muted-foreground" />
                      <span className="text-[11px] text-muted-foreground">dive</span>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      <div
                        className={`flex size-12 items-center justify-center rounded-xl font-bold text-xl ${groupBg(repResult.endGroup)} ${groupColor(repResult.endGroup)}`}
                      >
                        {repResult.endGroup}
                      </div>
                      <span className="text-[11px] text-muted-foreground">End group</span>
                    </div>
                  </>
                )}
              </div>

              <Separator />

              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Residual Nitrogen Time (RNT)</span>
                  <span className="font-medium">
                    {repResult.rnt !== null ? `${repResult.rnt} min` : "N/A"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">No-Deco Limit (NDL) at {repDepth}{depthUnit}</span>
                  <span className="font-medium">
                    {repResult.ndl !== null ? `${repResult.ndl} min` : "N/A"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground font-medium">Adjusted NDL (max bottom time)</span>
                  <Badge
                    variant={repResult.andl !== null && repResult.andl <= 10 ? "destructive" : "outline"}
                    className="text-sm font-semibold"
                  >
                    {repResult.andl !== null ? `${repResult.andl} min` : "N/A"}
                  </Badge>
                </div>
              </div>

              {repResult.andl !== null && repResult.andl <= 10 && (
                <div className="flex items-start gap-2 rounded-lg bg-red-500/10 p-3 text-sm text-red-700">
                  <AlertTriangle className="size-4 mt-0.5 shrink-0" />
                  <span>Very limited bottom time. Consider a shallower depth or longer surface interval.</span>
                </div>
              )}

              {repResult.andl !== null && repResult.andl > 10 && (
                <div className="flex items-start gap-2 rounded-lg bg-emerald-500/10 p-3 text-sm text-emerald-700">
                  <CheckCircle2 className="size-4 mt-0.5 shrink-0" />
                  <span>
                    You can dive to {repDepth}{depthUnit} for up to <strong>{repResult.andl} min</strong> within no-decompression limits.
                  </span>
                </div>
              )}

              <div className="flex items-start gap-2 rounded-lg bg-muted p-3 text-xs text-muted-foreground">
                <Info className="size-3.5 mt-0.5 shrink-0" />
                <span>
                  Based on NAUI recreational dive tables. Always use a dive computer as your primary reference.
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
