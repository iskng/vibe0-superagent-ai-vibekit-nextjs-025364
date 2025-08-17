"use client"

import { Button } from "@/components/ui/button"
import { Heart, X, Star } from "lucide-react"

interface ActionButtonsProps {
  onAction: (action: "like" | "pass") => void
}

export function ActionButtons({ onAction }: ActionButtonsProps) {
  return (
    <div className="flex justify-center gap-6 mt-6">
      <Button
        variant="outline"
        size="lg"
        className="w-16 h-16 rounded-full border-2 border-gray-300 hover:border-red-400 hover:bg-red-50 transition-all duration-200"
        onClick={() => onAction("pass")}
      >
        <X size={24} className="text-gray-600 hover:text-red-500" />
      </Button>
      
      <Button
        variant="outline"
        size="lg"
        className="w-20 h-20 rounded-full border-2 border-purple-300 hover:border-purple-500 hover:bg-purple-50 transition-all duration-200"
        onClick={() => onAction("like")}
      >
        <Heart size={28} className="text-purple-500 hover:text-purple-700" />
      </Button>
      
      <Button
        variant="outline"
        size="lg"
        className="w-16 h-16 rounded-full border-2 border-blue-300 hover:border-blue-500 hover:bg-blue-50 transition-all duration-200"
      >
        <Star size={24} className="text-blue-500 hover:text-blue-700" />
      </Button>
    </div>
  )
}