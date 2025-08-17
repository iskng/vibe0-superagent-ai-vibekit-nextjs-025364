"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Heart, Calendar, User, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", icon: Sparkles, label: "Discover" },
  { href: "/likes", icon: Heart, label: "Likes" },
  { href: "/messages", icon: Calendar, label: "Dates" },
  { href: "/profile", icon: User, label: "Profile" },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-pb">
      <div className="flex justify-around items-center py-2 px-4">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center py-2 px-3 rounded-lg transition-colors",
                isActive 
                  ? "text-purple-600" 
                  : "text-gray-500 hover:text-gray-700"
              )}
            >
              <Icon size={24} className={cn(isActive && "fill-current")} />
              <span className="text-xs mt-1 font-medium">{label}</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}