"use client"

import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { addDive } from "@/lib/dive-store"
import { toast } from "sonner"
import { useUnits } from "@/lib/units-context"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { BuddyInput } from "./buddy-input"
import { PhotoUpload } from "./photo-upload"
import { RatingStars } from "./rating-stars"

const diveSchema = z.object({
  date: z.string().min(1, "Date is required"),
  diveSite: z.string().min(1, "Dive site is required"),
  location: z.string().min(1, "Location is required"),
  diveType: z.enum(["recreational", "deep", "drift", "night", "wreck", "cave", "shore"]),
  maxDepth: z.coerce.number().min(1, "Required").max(5000, "Invalid depth"),
  duration: z.coerce.number().min(1, "Min 1 min").max(600, "Max 600 min"),
  waterTemp: z.coerce.number().min(-148, "Invalid temp").max(212, "Invalid temp"),
  startPsi: z.coerce.number().min(0, "Min 0 PSI").max(4500, "Max 4500 PSI"),
  endPsi: z.coerce.number().min(0, "Min 0 PSI").max(4500, "Max 4500 PSI"),
  visibility: z.enum(["poor", "fair", "good", "excellent"]),
  current: z.enum(["none", "light", "moderate", "strong"]),
  notes: z.string(),
  rating: z.number().min(0).max(5),
  buddies: z.array(z.string()),
  photos: z.array(z.string()),
})

type DiveFormValues = z.infer<typeof diveSchema>

export function DiveForm() {
  const router = useRouter()
  const { depthUnit, tempUnit, toMeters, toCelsius, units } = useUnits()
  const form = useForm<DiveFormValues>({
    resolver: zodResolver(diveSchema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
      diveSite: "",
      location: "",
      diveType: "recreational",
      maxDepth: 0,
      duration: 0,
      waterTemp: units === "imperial" ? 77 : 25,
      startPsi: 3000,
      endPsi: 500,
      visibility: "good",
      current: "none",
      notes: "",
      rating: 0,
      buddies: [],
      photos: [],
    },
  })

  function onSubmit(values: DiveFormValues) {
    const dive = {
      ...values,
      maxDepth: toMeters(values.maxDepth),
      waterTemp: toCelsius(values.waterTemp),
      id: `d${Date.now()}`,
      createdAt: new Date().toISOString(),
    }
    addDive(dive)
    toast.success("Dive logged successfully!")
    router.push(`/dives/${dive.id}`)
  }

  const startPsi = form.watch("startPsi")
  const endPsi = form.watch("endPsi")
  const airConsumed = startPsi - endPsi

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6">
        {/* Basic Info */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Info</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <FormField
              control={form.control}
              name="date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Date</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="diveType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Dive Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="recreational">Recreational</SelectItem>
                      <SelectItem value="deep">Deep</SelectItem>
                      <SelectItem value="drift">Drift</SelectItem>
                      <SelectItem value="night">Night</SelectItem>
                      <SelectItem value="wreck">Wreck</SelectItem>
                      <SelectItem value="cave">Cave</SelectItem>
                      <SelectItem value="shore">Shore</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="diveSite"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Dive Site</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Blue Corner" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Palau, Micronesia" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {/* Dive Data */}
        <Card>
          <CardHeader>
            <CardTitle>Dive Data</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <FormField
              control={form.control}
              name="maxDepth"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Max Depth ({depthUnit})</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.1" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="duration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Duration (min)</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="waterTemp"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Water Temp ({tempUnit})</FormLabel>
                  <FormControl>
                    <Input type="number" step="0.1" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="visibility"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Visibility</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select visibility" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="poor">Poor</SelectItem>
                      <SelectItem value="fair">Fair</SelectItem>
                      <SelectItem value="good">Good</SelectItem>
                      <SelectItem value="excellent">Excellent</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="current"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select current" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="none">None</SelectItem>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="moderate">Moderate</SelectItem>
                      <SelectItem value="strong">Strong</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {/* Air */}
        <Card>
          <CardHeader>
            <CardTitle>Air</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-3">
            <FormField
              control={form.control}
              name="startPsi"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Starting PSI</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="endPsi"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ending PSI</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex flex-col justify-end">
              <p className="text-sm font-medium mb-1">Air Consumed</p>
              <div className="flex h-9 items-center rounded-md border bg-muted px-3 text-sm text-muted-foreground">
                {airConsumed > 0 ? `${airConsumed} PSI` : "--"}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Buddies */}
        <Card>
          <CardHeader>
            <CardTitle>Dive Buddies</CardTitle>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="buddies"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <BuddyInput value={field.value} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {/* Photos */}
        <Card>
          <CardHeader>
            <CardTitle>Photos</CardTitle>
          </CardHeader>
          <CardContent>
            <FormField
              control={form.control}
              name="photos"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <PhotoUpload value={field.value} onChange={field.onChange} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        {/* Notes & Rating */}
        <Card>
          <CardHeader>
            <CardTitle>Notes & Rating</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Rating</FormLabel>
                  <FormControl>
                    <RatingStars value={field.value} onChange={field.onChange} size="lg" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe your dive experience, marine life spotted, conditions..."
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Any observations, wildlife sightings, or memorable moments.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Separator />

        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>
          <Button type="submit">Log Dive</Button>
        </div>
      </form>
    </Form>
  )
}
