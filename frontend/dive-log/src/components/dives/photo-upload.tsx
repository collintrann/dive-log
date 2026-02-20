"use client"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Camera, X } from "lucide-react"

interface PhotoUploadProps {
  value: string[]
  onChange: (photos: string[]) => void
  max?: number
}

export function PhotoUpload({ value, onChange, max = 4 }: PhotoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  function handleFiles(fileList: FileList | null) {
    if (!fileList) return
    const remaining = max - value.length
    const files = Array.from(fileList).slice(0, remaining)

    files.forEach((file) => {
      const reader = new FileReader()
      reader.onloadend = () => {
        const result = reader.result as string
        onChange([...value, result])
      }
      reader.readAsDataURL(file)
    })
  }

  function removePhoto(index: number) {
    onChange(value.filter((_, i) => i !== index))
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {value.map((photo, index) => (
          <div key={index} className="relative group aspect-square rounded-lg overflow-hidden border">
            <img
              src={photo}
              alt={`Dive photo ${index + 1}`}
              className="size-full object-cover"
            />
            <button
              type="button"
              onClick={() => removePhoto(index)}
              className="absolute top-1 right-1 rounded-full bg-foreground/70 p-1 text-background opacity-0 transition-opacity group-hover:opacity-100"
              aria-label={`Remove photo ${index + 1}`}
            >
              <X className="size-3" />
            </button>
          </div>
        ))}
        {value.length < max && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="flex aspect-square items-center justify-center rounded-lg border-2 border-dashed text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Camera className="size-6" />
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => handleFiles(e.target.files)}
        className="hidden"
      />
      <p className="text-xs text-muted-foreground">
        Up to {max} photos. Click the + area or drag and drop.
      </p>
    </div>
  )
}
