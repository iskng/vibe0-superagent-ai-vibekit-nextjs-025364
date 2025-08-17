"use client"

import { Button } from "@/components/ui/button"
import { Sparkles, Heart } from "lucide-react"
import { useRouter } from "next/navigation"

export function CompleteStep() {
  const router = useRouter()

  const handleStartDiscovering = () => {
    router.push("/")
  }

  return (
    <div className="text-center space-y-8">
      <div className="w-32 h-32 mx-auto bg-gradient-to-br from-purple-200 to-pink-200 rounded-full flex items-center justify-center mb-8 relative">
        <Heart size={48} className="text-purple-600" />
        <div className="absolute -top-2 -right-2 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
          <Sparkles size={24} className="text-yellow-800" />
        </div>
      </div>
      
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">
          Your profile looks amazing! 🎉
        </h2>
        
        <p className="text-gray-700 leading-relaxed">
          You're all set to start meeting incredible people. Remember, the best 
          connections happen when you're authentic and genuine.
        </p>
        
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-purple-50 p-4 rounded-xl">
            <div className="text-2xl mb-2">✨</div>
            <h3 className="font-semibold text-purple-900 text-sm">Be Yourself</h3>
            <p className="text-xs text-purple-700 mt-1">Authenticity attracts the right people</p>
          </div>
          <div className="bg-pink-50 p-4 rounded-xl">
            <div className="text-2xl mb-2">💬</div>
            <h3 className="font-semibold text-pink-900 text-sm">Start Conversations</h3>
            <p className="text-xs text-pink-700 mt-1">Comment on photos and prompts</p>
          </div>
        </div>
      </div>

      <Button 
        onClick={handleStartDiscovering}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full py-4 text-lg font-medium"
      >
        Start Discovering ✨
      </Button>
    </div>
  )
}