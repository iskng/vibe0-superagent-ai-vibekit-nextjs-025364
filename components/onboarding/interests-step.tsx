"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const availableInterests = [
  "Travel", "Photography", "Cooking", "Fitness", "Music", "Movies", "Reading", 
  "Dancing", "Hiking", "Art", "Coffee", "Wine", "Gaming", "Sports", "Yoga", 
  "Running", "Swimming", "Cycling", "Camping", "Gardening", "Fashion", "Tech",
  "Volunteering", "Writing", "Languages", "Comedy", "Theater", "Concerts",
  "Museums", "Beach", "Mountains", "City Life", "Nature", "Animals", "Dogs",
  "Cats", "Food", "Nightlife", "Meditation", "Spirituality", "Astrology"
]

interface InterestsStepProps {
  onNext: (data: any) => void
  formData: any
}

export function InterestsStep({ onNext, formData }: InterestsStepProps) {
  const [selectedInterests, setSelectedInterests] = useState<string[]>(formData.interests || [])

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest))
    } else if (selectedInterests.length < 10) {
      setSelectedInterests([...selectedInterests, interest])
    }
  }

  const handleNext = () => {
    onNext({ interests: selectedInterests })
  }

  const canContinue = selectedInterests.length >= 3

  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="text-gray-700 mb-2">
          Select at least 3 interests to help us find better matches
        </p>
        <p className="text-sm text-purple-600">
          {selectedInterests.length}/10 interests selected
        </p>
      </div>

      <div className="flex flex-wrap gap-2 max-h-96 overflow-y-auto">
        {availableInterests.map((interest) => {
          const isSelected = selectedInterests.includes(interest)
          const canSelect = !isSelected && selectedInterests.length < 10
          
          return (
            <Badge
              key={interest}
              variant={isSelected ? "default" : "outline"}
              className={`
                cursor-pointer px-4 py-2 text-sm transition-all
                ${isSelected 
                  ? "bg-purple-600 text-white hover:bg-purple-700" 
                  : canSelect
                    ? "hover:bg-purple-100 hover:border-purple-300"
                    : "opacity-50 cursor-not-allowed"
                }
              `}
              onClick={() => (isSelected || canSelect) && toggleInterest(interest)}
            >
              {interest}
            </Badge>
          )
        })}
      </div>

      <div className="bg-purple-50 p-4 rounded-xl">
        <p className="text-sm text-purple-800">
          🎯 <strong>Pro tip:</strong> Choose interests that truly represent you. 
          This helps us show you to people with similar passions.
        </p>
      </div>

      <Button 
        onClick={handleNext}
        disabled={!canContinue}
        className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-full py-3 disabled:bg-gray-300"
      >
        Continue {canContinue ? "✓" : `(${3 - selectedInterests.length} more needed)`}
      </Button>
    </div>
  )
}