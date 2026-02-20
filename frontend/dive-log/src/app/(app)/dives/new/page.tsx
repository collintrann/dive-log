"use client"

import dynamic from "next/dynamic"

const DiveForm = dynamic(() => import("@/components/dives/dive-form").then(m => m.DiveForm), {
  ssr: false,
  loading: () => <div className="text-muted-foreground text-sm p-4">Loading form...</div>,
})

export default function NewDivePage() {
  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-balance">Log a Dive</h1>
        <p className="text-muted-foreground">
          Record the details of your latest dive.
        </p>
      </div>
      <DiveForm />
    </div>
  )
}
