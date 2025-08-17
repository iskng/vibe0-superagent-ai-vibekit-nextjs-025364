"use client"

import { Settings, Camera, Edit3, MapPin } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const userProfile = {
  name: "You",
  age: 25,
  location: "San Francisco",
  photos: ["/api/placeholder/200/300", "/api/placeholder/200/300"],
  prompts: [
    {
      question: "My simple pleasures",
      answer: "Sunday morning coffee and a good book"
    },
    {
      question: "I'm looking for",
      answer: "Someone genuine who loves adventure"
    }
  ],
  interests: ["Travel", "Photography", "Coffee", "Hiking"]
}

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4 pt-8">
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-purple-900">Profile</h1>
          <Button variant="ghost" size="icon" className="text-purple-600">
            <Settings size={20} />
          </Button>
        </div>

        <Card className="p-6 bg-white rounded-2xl shadow-sm mb-6">
          <div className="text-center mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full mx-auto mb-4 flex items-center justify-center relative">
              <span className="text-4xl">👤</span>
              <Button size="sm" variant="outline" className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full p-0">
                <Camera size={14} />
              </Button>
            </div>
            <h2 className="text-xl font-bold text-gray-900">{userProfile.name}, {userProfile.age}</h2>
            <div className="flex items-center justify-center gap-1 text-gray-600 mt-1">
              <MapPin size={14} />
              <span className="text-sm">{userProfile.location}</span>
            </div>
          </div>

          <Button className="w-full bg-purple-600 hover:bg-purple-700 rounded-full mb-4">
            Edit Profile
          </Button>
        </Card>

        <Card className="p-6 bg-white rounded-2xl shadow-sm mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Photos</h3>
            <Button variant="ghost" size="sm" className="text-purple-600">
              <Edit3 size={16} className="mr-1" />
              Edit
            </Button>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center">
                {index < 2 ? (
                  <div className="w-full h-full bg-gradient-to-br from-purple-200 to-pink-200 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">📷</span>
                  </div>
                ) : (
                  <Camera size={24} className="text-gray-400" />
                )}
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 bg-white rounded-2xl shadow-sm mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">About Me</h3>
            <Button variant="ghost" size="sm" className="text-purple-600">
              <Edit3 size={16} className="mr-1" />
              Edit
            </Button>
          </div>
          <div className="space-y-4">
            {userProfile.prompts.map((prompt, index) => (
              <div key={index}>
                <h4 className="font-medium text-purple-900 mb-1">{prompt.question}</h4>
                <p className="text-gray-700 text-sm">{prompt.answer}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6 bg-white rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900">Interests</h3>
            <Button variant="ghost" size="sm" className="text-purple-600">
              <Edit3 size={16} className="mr-1" />
              Edit
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {userProfile.interests.map((interest) => (
              <Badge 
                key={interest} 
                variant="secondary" 
                className="bg-purple-100 text-purple-700 hover:bg-purple-200"
              >
                {interest}
              </Badge>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}