"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useUnits, type Units } from "@/lib/units-context"

export default function SettingsPage() {
  const { units, setUnits } = useUnits()

  return (
    <div className="flex flex-col gap-6 p-4 lg:p-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your preferences.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Units</CardTitle>
          <CardDescription>Choose the unit system used across the app.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            {(["metric", "imperial"] as Units[]).map((option) => (
              <button
                key={option}
                onClick={() => setUnits(option)}
                className={`flex-1 rounded-lg border px-4 py-3 text-sm font-medium text-left transition-colors ${
                  units === option
                    ? "border-primary bg-primary/5 text-primary"
                    : "border-border text-muted-foreground hover:bg-accent"
                }`}
              >
                <p className="font-semibold capitalize">{option}</p>
                <p className="text-xs mt-0.5 font-normal">
                  {option === "metric" ? "metres, °C" : "feet, °F"}
                </p>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
