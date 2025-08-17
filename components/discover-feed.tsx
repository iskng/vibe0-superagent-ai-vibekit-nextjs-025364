"use client"

import { useState } from "react"
import { ProfileCard } from "./profile-card"
import { ActionButtons } from "./action-buttons"
import { Button } from "./ui/button"
import Link from "next/link"
import { Settings } from "lucide-react"

const mockProfiles = [
  {
    id: 1,
    name: "Emma Rodriguez",
    age: 28,
    location: "San Francisco, CA",
    photos: ["/api/placeholder/400/600", "/api/placeholder/400/600"],
    prompt: "My simple pleasures",
    answer: "Sunday morning coffee at Blue Bottle, browsing City Lights bookstore, and discovering hidden hiking trails in Marin County. There's something magical about fog rolling over the Golden Gate Bridge.",
    interests: ["Photography", "Hiking", "Specialty Coffee", "Literature", "Urban Exploration"]
  },
  {
    id: 2,
    name: "Marcus Thompson",
    age: 31,
    location: "Brooklyn, NY",
    photos: ["/api/placeholder/400/600", "/api/placeholder/400/600"],
    prompt: "I'm looking for",
    answer: "Someone who appreciates good food (I make a mean risotto), enjoys live jazz in the Village, and isn't afraid of getting lost in a new neighborhood just to find the perfect slice of pizza.",
    interests: ["Jazz Music", "Cooking", "Food Photography", "Architecture", "Vinyl Records"]
  },
  {
    id: 3,
    name: "Aria Chen",
    age: 26,
    location: "Los Angeles, CA",
    photos: ["/api/placeholder/400/600", "/api/placeholder/400/600"],
    prompt: "A random fact about me",
    answer: "I speak four languages fluently and once got lost in Tokyo for 6 hours, which turned out to be the best adventure of my trip. Now I work as a UX designer and volunteer at animal shelters on weekends.",
    interests: ["UX Design", "Animal Welfare", "Language Learning", "International Travel", "Rock Climbing"]
  },
  {
    id: 4,
    name: "Diego Morales",
    age: 29,
    location: "Austin, TX",
    photos: ["/api/placeholder/400/600", "/api/placeholder/400/600"],
    prompt: "My perfect Sunday",
    answer: "Starts with breakfast tacos from Veracruz, followed by a long bike ride on the Lady Bird Lake Trail, then catching live music on South Lamar. Bonus points if it includes a spontaneous food truck discovery.",
    interests: ["Live Music", "Cycling", "Food Trucks", "Local History", "Outdoor Concerts"]
  },
  {
    id: 5,
    name: "Zoe Williams",
    age: 27,
    location: "Seattle, WA",
    photos: ["/api/placeholder/400/600", "/api/placeholder/400/600"],
    prompt: "Something I'm passionate about",
    answer: "Sustainable living and urban gardening. I grow my own herbs on my Capitol Hill apartment balcony and love exploring farmers markets. Also obsessed with finding the city's best coffee shops (current favorite: Victrola).",
    interests: ["Sustainable Living", "Urban Gardening", "Coffee Culture", "Farmers Markets", "Environmental Science"]
  }
]

export function DiscoverFeed() {
  const [currentIndex, setCurrentIndex] = useState(0)
  
  const handleAction = (action: "like" | "pass") => {
    if (currentIndex < mockProfiles.length - 1) {
      setCurrentIndex(currentIndex + 1)
    } else {
      setCurrentIndex(0)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4 pt-8">
      <div className="max-w-sm mx-auto">
        <div className="text-center mb-6">
          <div className="flex items-center justify-between mb-4">
            <div></div>
            <div>
              <h1 className="text-2xl font-bold text-purple-900 mb-1">yahello</h1>
              <p className="text-purple-600 text-sm">Find your perfect match</p>
            </div>
            <Link href="/onboarding">
              <Button variant="ghost" size="icon" className="text-purple-600">
                <Settings size={20} />
              </Button>
            </Link>
          </div>
        </div>
        
        {mockProfiles.length > 0 && (
          <>
            <ProfileCard profile={mockProfiles[currentIndex]} />
            <ActionButtons onAction={handleAction} />
          </>
        )}
      </div>
    </div>
  )
}