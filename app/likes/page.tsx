"use client"

import { Heart, MessageCircle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const mockLikes = [
  { id: 1, name: "Emma", age: 26, mutual: true },
  { id: 2, name: "Sarah", age: 28, mutual: false },
  { id: 3, name: "Jessica", age: 25, mutual: true },
]

export default function LikesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4 pt-8">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-purple-900 mb-6 text-center">Likes</h1>
        
        <div className="space-y-4">
          {mockLikes.map((like) => (
            <Card key={like.id} className="p-4 bg-white rounded-2xl shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full flex items-center justify-center">
                    <span className="text-2xl">👤</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{like.name}, {like.age}</h3>
                    <p className="text-sm text-gray-500">
                      {like.mutual ? "Mutual like" : "Liked you"}
                    </p>
                  </div>
                </div>
                
                {like.mutual && (
                  <Button size="sm" className="bg-purple-600 hover:bg-purple-700 rounded-full">
                    <MessageCircle size={16} className="mr-1" />
                    Message
                  </Button>
                )}
              </div>
            </Card>
          ))}
        </div>
        
        {mockLikes.length === 0 && (
          <div className="text-center py-12">
            <Heart size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-600 mb-2">No likes yet</h3>
            <p className="text-gray-500">Keep swiping to find your matches!</p>
          </div>
        )}
      </div>
    </div>
  )
}