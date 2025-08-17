"use client"

import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"

interface WelcomeStepProps {
  onNext: () => void
}

export function WelcomeStep({ onNext }: WelcomeStepProps) {
  return (
    <div className="text-center space-y-8">
      <div className="w-32 h-32 mx-auto bg-gradient-to-br from-purple-200 to-pink-200 rounded-full flex items-center justify-center mb-8">
        <Heart size={48} className="text-purple-600" />
      </div>
      
      <div className="space-y-4">
        <p className="text-gray-700 leading-relaxed">
          We're excited to help you find meaningful connections. Let's set up your profile 
          to attract the right people.
        </p>
        
        <div className="bg-purple-50 p-4 rounded-xl">
          <p className="text-sm text-purple-800">
            💡 <strong>Pro tip:</strong> The more complete your profile, the better your matches!
          </p>
        </div>
      </div>

      <Button 
        onClick={onNext}
        className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-full py-3 text-lg font-medium"
      >
        Get Started
      </Button>
    </div>
  )
}