"use client"

import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface RatingStarsProps {
  value: number
  onChange: (rating: number) => void
  size?: "sm" | "md" | "lg"
}

const sizes = {
  sm: "size-4",
  md: "size-5",
  lg: "size-6",
}

export function RatingStars({ value, onChange, size = "md" }: RatingStarsProps) {
  return (
    <div className="flex gap-1" role="radiogroup" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onChange(star === value ? 0 : star)}
          className="rounded-sm transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-ring"
          role="radio"
          aria-checked={star <= value}
          aria-label={`${star} star${star !== 1 ? "s" : ""}`}
        >
          <Star
            className={cn(
              sizes[size],
              star <= value
                ? "fill-chart-4 text-chart-4"
                : "fill-none text-muted-foreground/40 hover:text-chart-4/60"
            )}
          />
        </button>
      ))}
    </div>
  )
}
