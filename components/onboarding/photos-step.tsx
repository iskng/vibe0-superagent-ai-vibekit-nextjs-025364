"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Camera, Plus, X } from "lucide-react"

interface PhotosStepProps {
  onNext: (data: any) => void
  formData: any
}

export function PhotosStep({ onNext, formData }: PhotosStepProps) {
  const [photos, setPhotos] = useState(formData.photos || [])

  const handleAddPhoto = () => {
    if (photos.length < 6) {
      setPhotos([...photos, `photo-${photos.length + 1}`])
    }
  }

  const handleRemovePhoto = (index: number) => {
    setPhotos(photos.filter((_: any, i: number) => i !== index))
  }

  const handleNext = () => {
    onNext({ photos })
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="text-gray-700 mb-4">
          Add at least 3 photos to show your personality
        </p>
        <p className="text-sm text-purple-600">
          {photos.length}/6 photos added
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <Card 
            key={index} 
            className="aspect-square flex items-center justify-center relative cursor-pointer hover:shadow-md transition-shadow"
            onClick={index >= photos.length ? handleAddPhoto : undefined}
          >
            {index < photos.length ? (
              <>
                <div className="w-full h-full bg-gradient-to-br from-purple-200 to-pink-200 rounded-lg flex items-center justify-center">
                  <Camera size={32} className="text-purple-600" />
                </div>
                <Button
                  variant="destructive"
                  size="sm"
                  className="absolute -top-2 -right-2 w-6 h-6 rounded-full p-0"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleRemovePhoto(index)
                  }}
                >
                  <X size={14} />
                </Button>
              </>
            ) : (
              <div className="text-gray-400 flex flex-col items-center gap-2">
                <Plus size={24} />
                <span className="text-xs">Add photo</span>
              </div>
            )}
          </Card>
        ))}
      </div>

      <div className="bg-purple-50 p-4 rounded-xl">
        <p className="text-sm text-purple-800">
          📸 <strong>Photo tips:</strong> Use recent photos that clearly show your face. 
          Mix close-ups with full body shots and activity photos.
        </p>
      </div>

      <Button 
        onClick={handleNext}
        disabled={photos.length < 3}
        className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-full py-3 disabled:bg-gray-300"
      >
        Continue ({photos.length >= 3 ? "✓" : `${3 - photos.length} more needed`})
      </Button>
    </div>
  )
}