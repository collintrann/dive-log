"use client"

import { useState, type KeyboardEvent } from "react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { X } from "lucide-react"

interface BuddyInputProps {
  value: string[]
  onChange: (buddies: string[]) => void
}

export function BuddyInput({ value, onChange }: BuddyInputProps) {
  const [input, setInput] = useState("")

  function addBuddy(name: string) {
    const trimmed = name.trim()
    if (trimmed && !value.includes(trimmed)) {
      onChange([...value, trimmed])
    }
    setInput("")
  }

  function removeBuddy(name: string) {
    onChange(value.filter((b) => b !== name))
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault()
      addBuddy(input)
    }
    if (e.key === "Backspace" && !input && value.length > 0) {
      removeBuddy(value[value.length - 1])
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap gap-1.5">
        {value.map((buddy) => (
          <Badge key={buddy} variant="secondary" className="gap-1 pr-1">
            {buddy}
            <button
              type="button"
              onClick={() => removeBuddy(buddy)}
              className="ml-0.5 rounded-full p-0.5 hover:bg-foreground/10"
              aria-label={`Remove ${buddy}`}
            >
              <X className="size-3" />
            </button>
          </Badge>
        ))}
      </div>
      <Input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={() => {
          if (input.trim()) addBuddy(input)
        }}
        placeholder="Type a name and press Enter..."
      />
      <p className="text-xs text-muted-foreground">
        Press Enter or comma to add a dive buddy
      </p>
    </div>
  )
}
