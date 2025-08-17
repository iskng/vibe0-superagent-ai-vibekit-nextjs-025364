"use client"

import { useState } from "react"
import { Calendar, Clock, MapPin, Coffee, Utensils, Camera, Music } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CalendarModal } from "@/components/calendar-modal"

interface ScheduledDate {
  id: number
  name: string
  age: number
  date: string
  time: string
  activity: string
  status: 'upcoming' | 'completed'
  location?: string
}

const activityIcons = {
  Coffee: Coffee,
  Dinner: Utensils,
  Museum: Camera,
  Concert: Music
}

const activityColors = {
  Coffee: "bg-amber-100 text-amber-700",
  Dinner: "bg-red-100 text-red-700", 
  Museum: "bg-purple-100 text-purple-700",
  Concert: "bg-blue-100 text-blue-700"
}

const mockMatches = [
  { 
    id: 1, 
    name: "Emma Rodriguez", 
    age: 28,
    hasScheduled: false
  },
  { 
    id: 2, 
    name: "Marcus Thompson", 
    age: 31,
    hasScheduled: true,
    scheduledDate: "2025-08-20",
    scheduledTime: "7:00 PM",
    activity: "Dinner"
  },
  { 
    id: 3, 
    name: "Aria Chen", 
    age: 26,
    hasScheduled: true,
    scheduledDate: "2025-08-18",
    scheduledTime: "2:00 PM", 
    activity: "Coffee"
  },
  { 
    id: 4, 
    name: "Diego Morales", 
    age: 29,
    hasScheduled: false
  },
]

export default function DatesPage() {
  const [scheduledDates, setScheduledDates] = useState<ScheduledDate[]>([
    {
      id: 2,
      name: "Marcus Thompson",
      age: 31,
      date: "2025-08-20",
      time: "7:00 PM",
      activity: "Dinner",
      status: 'upcoming',
      location: "Little Italy"
    },
    {
      id: 3,
      name: "Aria Chen",
      age: 26,
      date: "2025-08-18",
      time: "2:00 PM",
      activity: "Coffee",
      status: 'upcoming',
      location: "Downtown"
    }
  ])
  
  const [calendarModal, setCalendarModal] = useState<{isOpen: boolean, matchName: string, matchId: number}>({
    isOpen: false,
    matchName: "",
    matchId: 0
  })

  const handleScheduleDate = (date: string, time: string, activity: string) => {
    const newDate: ScheduledDate = {
      id: calendarModal.matchId,
      name: calendarModal.matchName,
      age: mockMatches.find(m => m.id === calendarModal.matchId)?.age || 0,
      date,
      time,
      activity,
      status: 'upcoming'
    }
    setScheduledDates([...scheduledDates, newDate])
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      weekday: 'long',
      month: 'short', 
      day: 'numeric' 
    })
  }

  const unscheduledMatches = mockMatches.filter(match => 
    !scheduledDates.some(date => date.id === match.id)
  )

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4 pt-8">
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-purple-900 mb-6 text-center">Your Dates</h1>
        
        <div className="space-y-6">
          {scheduledDates.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-3">Scheduled</h2>
              <div className="space-y-3">
                {scheduledDates.map((date) => {
                  const ActivityIcon = activityIcons[date.activity as keyof typeof activityIcons]
                  return (
                    <Card key={`${date.id}-${date.date}`} className="p-4 bg-white rounded-2xl shadow-sm">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full flex items-center justify-center">
                          <span className="text-xl">👤</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-gray-900">{date.name}</h3>
                            <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">
                              {date.status}
                            </Badge>
                          </div>
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Calendar size={14} />
                              <span>{formatDate(date.date)}</span>
                              <Clock size={14} />
                              <span>{date.time}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                              <ActivityIcon size={14} />
                              <Badge 
                                variant="secondary" 
                                className={`${activityColors[date.activity as keyof typeof activityColors]} text-xs`}
                              >
                                {date.activity}
                              </Badge>
                              {date.location && (
                                <div className="flex items-center gap-1 text-gray-500">
                                  <MapPin size={12} />
                                  <span className="text-xs">{date.location}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </Card>
                  )
                })}
              </div>
            </div>
          )}

          {unscheduledMatches.length > 0 && (
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-3">Your Matches</h2>
              <div className="space-y-3">
                {unscheduledMatches.map((match) => (
                  <Card 
                    key={match.id} 
                    className="p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => setCalendarModal({isOpen: true, matchName: match.name, matchId: match.id})}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full flex items-center justify-center">
                        <span className="text-xl">👤</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold text-gray-900">{match.name}</h3>
                          <Badge variant="outline" className="text-purple-600 border-purple-200 text-xs">
                            Schedule Date
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600">Tap to schedule your first date</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {scheduledDates.length === 0 && unscheduledMatches.length === 0 && (
          <div className="text-center py-12">
            <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-medium text-gray-600 mb-2">No dates scheduled</h3>
            <p className="text-gray-500">Start matching to schedule your first date!</p>
          </div>
        )}
      </div>

      <CalendarModal
        isOpen={calendarModal.isOpen}
        onClose={() => setCalendarModal({isOpen: false, matchName: "", matchId: 0})}
        matchName={calendarModal.matchName}
        onSchedule={handleScheduleDate}
      />
    </div>
  )
}