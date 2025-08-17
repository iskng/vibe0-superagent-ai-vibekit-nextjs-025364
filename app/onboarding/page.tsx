"use client"

import { useState } from "react"
import { OnboardingStep } from "@/components/onboarding-step"

const steps = [
  {
    id: "welcome",
    title: "Welcome to yahello",
    subtitle: "Let's create your perfect profile",
    component: "welcome"
  },
  {
    id: "photos",
    title: "Add your photos",
    subtitle: "Show your best self with great photos",
    component: "photos"
  },
  {
    id: "basic-info",
    title: "Basic info",
    subtitle: "Tell us a bit about yourself",
    component: "basic-info"
  },
  {
    id: "prompts",
    title: "Answer prompts",
    subtitle: "Help others get to know you",
    component: "prompts"
  },
  {
    id: "interests",
    title: "Your interests",
    subtitle: "What do you love doing?",
    component: "interests"
  },
  {
    id: "complete",
    title: "You're all set!",
    subtitle: "Time to start meeting amazing people",
    component: "complete"
  }
]

export default function OnboardingPage() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0)
  const [formData, setFormData] = useState({})

  const handleNext = (stepData?: any) => {
    if (stepData) {
      setFormData(prev => ({ ...prev, ...stepData }))
    }
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1)
    }
  }

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <OnboardingStep
        step={steps[currentStepIndex]}
        currentStep={currentStepIndex + 1}
        totalSteps={steps.length}
        onNext={handleNext}
        onBack={handleBack}
        formData={formData}
      />
    </div>
  )
}