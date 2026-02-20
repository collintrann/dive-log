"use client"

import { useEffect, useState, useMemo } from "react"
import Link from "next/link"
import { getDives } from "@/lib/dive-store"
import type { Dive, DiveType } from "@/lib/types"
import { DiveCard } from "@/components/dives/dive-card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { PlusCircle, Search } from "lucide-react"

const diveTypes: { value: DiveType | "all"; label: string }[] = [
  { value: "all", label: "All Types" },
  { value: "recreational", label: "Recreational" },
  { value: "deep", label: "Deep" },
  { value: "drift", label: "Drift" },
  { value: "night", label: "Night" },
  { value: "wreck", label: "Wreck" },
  { value: "cave", label: "Cave" },
  { value: "shore", label: "Shore" },
]

export default function DiveListPage() {
  const [dives, setDives] = useState<Dive[]>([])
  const [search, setSearch] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")

  useEffect(() => {
    setDives(getDives())
  }, [])

  const filtered = useMemo(() => {
    let list = [...dives].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    )
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(
        (d) =>
          d.diveSite.toLowerCase().includes(q) ||
          d.location.toLowerCase().includes(q) ||
          d.buddies.some((b) => b.toLowerCase().includes(q))
      )
    }
    if (typeFilter !== "all") {
      list = list.filter((d) => d.diveType === typeFilter)
    }
    return list
  }, [dives, search, typeFilter])

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-balance">My Dives</h1>
          <p className="text-muted-foreground">
            {dives.length} dive{dives.length !== 1 ? "s" : ""} logged
          </p>
        </div>
        <Button asChild>
          <Link href="/dives/new">
            <PlusCircle className="size-4 mr-2" />
            Log a Dive
          </Link>
        </Button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search dive sites, locations, or buddies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent>
            {diveTypes.map((t) => (
              <SelectItem key={t.value} value={t.value}>
                {t.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16">
          <p className="text-muted-foreground">No dives found.</p>
          {search || typeFilter !== "all" ? (
            <Button
              variant="link"
              onClick={() => {
                setSearch("")
                setTypeFilter("all")
              }}
            >
              Clear filters
            </Button>
          ) : (
            <Button asChild variant="link">
              <Link href="/dives/new">Log your first dive</Link>
            </Button>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((dive) => (
            <DiveCard key={dive.id} dive={dive} />
          ))}
        </div>
      )}
    </div>
  )
}
