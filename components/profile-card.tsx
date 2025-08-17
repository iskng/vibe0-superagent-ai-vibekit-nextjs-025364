"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Heart } from "lucide-react"

interface Profile {
  id: number
  name: string
  age: number
  location: string
  photos: string[]
  prompt: string
  answer: string
  interests: string[]
}

interface ProfileCardProps {
  profile: Profile
}

export function ProfileCard({ profile }: ProfileCardProps) {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)

  return (
    <Card className="w-full h-[600px] relative overflow-hidden shadow-xl border-0 bg-white rounded-3xl">
      <div className="relative h-full">
        <div 
          className="h-3/5 bg-gradient-to-br from-purple-200 to-pink-200 relative overflow-hidden cursor-pointer"
          onClick={() => setCurrentPhotoIndex((prev) => prev === 0 ? 1 : 0)}
        >
          <div className="absolute top-4 left-4 right-4 flex gap-2">
            {profile.photos.map((_, index) => (
              <div
                key={index}
                className={`h-1 rounded-full flex-1 transition-colors ${
                  index === currentPhotoIndex ? 'bg-white' : 'bg-white/40'
                }`}
              />
            ))}
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-6xl text-white/20">📷</div>
          </div>
          
          <div className="absolute bottom-4 left-4 text-white">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-2xl font-bold">{profile.name}</h2>
              <span className="text-xl">{profile.age}</span>
            </div>
            <div className="flex items-center gap-1 text-white/90">
              <MapPin size={16} />
              <span className="text-sm">{profile.location}</span>
            </div>
          </div>
        </div>

        <div className="h-2/5 p-6 space-y-4">
          <div>
            <h3 className="text-lg font-semibold text-purple-900 mb-2">{profile.prompt}</h3>
            <p className="text-gray-700 leading-relaxed">{profile.answer}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {profile.interests.map((interest) => (
              <Badge 
                key={interest} 
                variant="secondary" 
                className="bg-purple-100 text-purple-700 hover:bg-purple-200 text-sm"
              >
                {interest}
              </Badge>
            ))}
          </div>

          <div className="flex justify-center">
            <Heart size={20} className="text-purple-300" />
          </div>
        </div>
      </div>
    </Card>
  )
}