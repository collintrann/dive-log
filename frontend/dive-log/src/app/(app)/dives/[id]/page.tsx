"use client"

import { useEffect, useState, use } from "react"
import { useRouter } from "next/navigation"
import { getDive } from "@/lib/dive-store"
import type { Dive } from "@/lib/types"
import { DiveDetail } from "@/components/dives/dive-detail"

export default function DiveDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const router = useRouter()
  const [dive, setDive] = useState<Dive | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const found = getDive(id)
    if (found) {
      setDive(found)
    }
    setLoading(false)
  }, [id])

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  if (!dive) {
    return (
      <div className="flex flex-col items-center justify-center p-12 gap-2">
        <p className="text-muted-foreground">Dive not found.</p>
        <button
          onClick={() => router.push("/dives")}
          className="text-primary text-sm underline underline-offset-4"
        >
          Back to dives
        </button>
      </div>
    )
  }

  return (
    <div className="p-4 lg:p-6 max-w-4xl">
      <DiveDetail dive={dive} />
    </div>
  )
}
