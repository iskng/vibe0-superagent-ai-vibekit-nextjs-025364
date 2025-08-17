"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface BasicInfoStepProps {
  onNext: (data: any) => void
  formData: any
}

export function BasicInfoStep({ onNext, formData }: BasicInfoStepProps) {
  const [name, setName] = useState(formData.name || "")
  const [age, setAge] = useState(formData.age || "")
  const [location, setLocation] = useState(formData.location || "")
  const [height, setHeight] = useState(formData.height || "")
  const [education, setEducation] = useState(formData.education || "")

  const handleNext = () => {
    onNext({
      name,
      age: parseInt(age),
      location,
      height,
      education
    })
  }

  const isValid = name && age && location

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div>
          <Label htmlFor="name" className="text-sm font-medium text-gray-700">
            First Name *
          </Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your first name"
            className="mt-1 rounded-xl"
          />
        </div>

        <div>
          <Label htmlFor="age" className="text-sm font-medium text-gray-700">
            Age *
          </Label>
          <Select value={age} onValueChange={setAge}>
            <SelectTrigger className="mt-1 rounded-xl">
              <SelectValue placeholder="Select your age" />
            </SelectTrigger>
            <SelectContent>
              {Array.from({ length: 63 }, (_, i) => i + 18).map((ageOption) => (
                <SelectItem key={ageOption} value={ageOption.toString()}>
                  {ageOption}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="location" className="text-sm font-medium text-gray-700">
            Location *
          </Label>
          <Input
            id="location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City, State"
            className="mt-1 rounded-xl"
          />
        </div>

        <div>
          <Label htmlFor="height" className="text-sm font-medium text-gray-700">
            Height
          </Label>
          <Select value={height} onValueChange={setHeight}>
            <SelectTrigger className="mt-1 rounded-xl">
              <SelectValue placeholder="Select height" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="4'10\"">4'10"</SelectItem>
              <SelectItem value="4'11\"">4'11"</SelectItem>
              <SelectItem value="5'0\"">5'0"</SelectItem>
              <SelectItem value="5'1\"">5'1"</SelectItem>
              <SelectItem value="5'2\"">5'2"</SelectItem>
              <SelectItem value="5'3\"">5'3"</SelectItem>
              <SelectItem value="5'4\"">5'4"</SelectItem>
              <SelectItem value="5'5\"">5'5"</SelectItem>
              <SelectItem value="5'6\"">5'6"</SelectItem>
              <SelectItem value="5'7\"">5'7"</SelectItem>
              <SelectItem value="5'8\"">5'8"</SelectItem>
              <SelectItem value="5'9\"">5'9"</SelectItem>
              <SelectItem value="5'10\"">5'10"</SelectItem>
              <SelectItem value="5'11\"">5'11"</SelectItem>
              <SelectItem value="6'0\"">6'0"</SelectItem>
              <SelectItem value="6'1\"">6'1"</SelectItem>
              <SelectItem value="6'2\"">6'2"</SelectItem>
              <SelectItem value="6'3\"">6'3"</SelectItem>
              <SelectItem value="6'4\"">6'4"</SelectItem>
              <SelectItem value="6'5\"">6'5"</SelectItem>
              <SelectItem value="6'6\"">6'6"</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="education" className="text-sm font-medium text-gray-700">
            Education
          </Label>
          <Select value={education} onValueChange={setEducation}>
            <SelectTrigger className="mt-1 rounded-xl">
              <SelectValue placeholder="Select education level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="high-school">High School</SelectItem>
              <SelectItem value="some-college">Some College</SelectItem>
              <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
              <SelectItem value="master">Master's Degree</SelectItem>
              <SelectItem value="phd">PhD</SelectItem>
              <SelectItem value="trade">Trade School</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button 
        onClick={handleNext}
        disabled={!isValid}
        className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-full py-3 disabled:bg-gray-300"
      >
        Continue
      </Button>
    </div>
  )
}