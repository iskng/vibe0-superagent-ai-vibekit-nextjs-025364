"use client"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ChevronLeft } from "lucide-react"
import { WelcomeStep } from "./onboarding/welcome-step"
import { PhotosStep } from "./onboarding/photos-step"
import { BasicInfoStep } from "./onboarding/basic-info-step"
import { PromptsStep } from "./onboarding/prompts-step"
import { InterestsStep } from "./onboarding/interests-step"
import { CompleteStep } from "./onboarding/complete-step"

interface Step {
  id: string
  title: string
  subtitle: string
  component: string
}

interface OnboardingStepProps {
  step: Step
  currentStep: number
  totalSteps: number
  onNext: (data?: any) => void
  onBack: () => void
  formData: any
}

export function OnboardingStep({ 
  step, 
  currentStep, 
  totalSteps, 
  onNext, 
  onBack, 
  formData 
}: OnboardingStepProps) {
  const progress = (currentStep / totalSteps) * 100

  const renderStep = () => {
    switch (step.component) {
      case "welcome":
        return <WelcomeStep onNext={onNext} />
      case "photos":
        return <PhotosStep onNext={onNext} formData={formData} />
      case "basic-info":
        return <BasicInfoStep onNext={onNext} formData={formData} />
      case "prompts":
        return <PromptsStep onNext={onNext} formData={formData} />
      case "interests":
        return <InterestsStep onNext={onNext} formData={formData} />
      case "complete":
        return <CompleteStep />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex items-center justify-between p-4">
        {currentStep > 1 && (
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onBack}
            className="text-purple-600"
          >
            <ChevronLeft size={20} />
          </Button>
        )}
        <div className="flex-1 mx-4">
          <Progress value={progress} className="h-2" />
        </div>
        <div className="text-sm text-purple-600 font-medium">
          {currentStep}/{totalSteps}
        </div>
      </div>

      <div className="flex-1 p-4">
        <div className="max-w-md mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-purple-900 mb-2">{step.title}</h1>
            <p className="text-purple-600">{step.subtitle}</p>
          </div>
          
          {renderStep()}
        </div>
      </div>
    </div>
  )
}