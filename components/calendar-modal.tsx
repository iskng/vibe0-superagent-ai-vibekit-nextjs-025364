"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X, Calendar, Clock, MapPin, Coffee, Utensils, Camera, Music } from "lucide-react"

interface CalendarModalProps {
  isOpen: boolean
  onClose: () => void
  matchName: string
  onSchedule: (date: string, time: string, activity: string) => void
}

const timeSlots = [
  "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", 
  "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM"
]

const activities = [
  { icon: Coffee, label: "Coffee", color: "bg-amber-100 text-amber-700" },
  { icon: Utensils, label: "Dinner", color: "bg-red-100 text-red-700" },
  { icon: Camera, label: "Museum", color: "bg-purple-100 text-purple-700" },
  { icon: Music, label: "Concert", color: "bg-blue-100 text-blue-700" },
]

export function CalendarModal({ isOpen, onClose, matchName, onSchedule }: CalendarModalProps) {
  const [selectedDate, setSelectedDate] = useState<string>("")
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [selectedActivity, setSelectedActivity] = useState<string>("")

  if (!isOpen) return null

  const generateCalendarDates = () => {
    const dates = []
    const today = new Date()
    
    for (let i = 0; i < 14; i++) {
      const date = new Date(today)
      date.setDate(today.getDate() + i)
      dates.push({
        date: date.toISOString().split('T')[0],
        display: date.toLocaleDateString('en-US', { 
          weekday: 'short', 
          month: 'short', 
          day: 'numeric' 
        }),
        isToday: i === 0,
        dayOfWeek: date.getDay()
      })
    }
    return dates
  }

  const handleSchedule = () => {
    if (selectedDate && selectedTime && selectedActivity) {
      onSchedule(selectedDate, selectedTime, selectedActivity)
      onClose()
      setSelectedDate("")
      setSelectedTime("")
      setSelectedActivity("")
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="w-full max-w-md bg-white rounded-3xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Schedule with {matchName}</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-gray-400">
            <X size={20} />
          </Button>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <Calendar size={16} />
              Select Date
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {generateCalendarDates().map((dateObj) => (
                <Button
                  key={dateObj.date}
                  variant={selectedDate === dateObj.date ? "default" : "outline"}
                  size="sm"
                  className={`text-xs h-12 ${
                    selectedDate === dateObj.date 
                      ? "bg-purple-600 text-white" 
                      : "hover:bg-purple-50"
                  }`}
                  onClick={() => setSelectedDate(dateObj.date)}
                >
                  <div className="text-center">
                    <div className="font-medium">{dateObj.display.split(' ')[1]} {dateObj.display.split(' ')[2]}</div>
                    <div className="text-xs opacity-75">{dateObj.display.split(' ')[0]}</div>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          {selectedDate && (
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <Clock size={16} />
                Select Time
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((time) => (
                  <Button
                    key={time}
                    variant={selectedTime === time ? "default" : "outline"}
                    size="sm"
                    className={`text-xs ${
                      selectedTime === time 
                        ? "bg-purple-600 text-white" 
                        : "hover:bg-purple-50"
                    }`}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {selectedTime && (
            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <MapPin size={16} />
                Activity
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {activities.map((activity) => {
                  const Icon = activity.icon
                  return (
                    <Button
                      key={activity.label}
                      variant={selectedActivity === activity.label ? "default" : "outline"}
                      className={`h-12 flex-col gap-1 ${
                        selectedActivity === activity.label 
                          ? "bg-purple-600 text-white" 
                          : `hover:${activity.color.replace('text-', 'bg-').replace('100', '50')} ${activity.color}`
                      }`}
                      onClick={() => setSelectedActivity(activity.label)}
                    >
                      <Icon size={16} />
                      <span className="text-xs">{activity.label}</span>
                    </Button>
                  )
                })}
              </div>
            </div>
          )}

          {selectedDate && selectedTime && selectedActivity && (
            <Button 
              onClick={handleSchedule}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-2xl"
            >
              Schedule Date
            </Button>
          )}
        </div>
      </Card>
    </div>
  )
}