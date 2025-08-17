"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const prompts = [
  "My simple pleasures",
  "I'm looking for",
  "A life goal of mine",
  "I'm overly competitive about",
  "The way to win me over is",
  "I want someone who",
  "The key to my heart is",
  "I'm weirdly attracted to",
  "Biggest risk I've taken",
  "My most irrational fear",
  "Green flags I look for",
  "I know the best spot in town for"
]

interface PromptsStepProps {
  onNext: (data: any) => void
  formData: any
}

export function PromptsStep({ onNext, formData }: PromptsStepProps) {
  const [selectedPrompts, setSelectedPrompts] = useState(formData.prompts || [{}, {}, {}])

  const handlePromptSelect = (index: number, prompt: string) => {
    const updated = [...selectedPrompts]
    updated[index] = { ...updated[index], question: prompt }
    setSelectedPrompts(updated)
  }

  const handleAnswerChange = (index: number, answer: string) => {
    const updated = [...selectedPrompts]
    updated[index] = { ...updated[index], answer }
    setSelectedPrompts(updated)
  }

  const handleNext = () => {
    onNext({ prompts: selectedPrompts.filter(p => p.question && p.answer) })
  }

  const completedPrompts = selectedPrompts.filter(p => p.question && p.answer).length
  const canContinue = completedPrompts >= 2

  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="text-gray-700 mb-2">
          Answer at least 2 prompts to help others get to know you
        </p>
        <p className="text-sm text-purple-600">
          {completedPrompts}/3 prompts completed
        </p>
      </div>

      <div className="space-y-4">
        {selectedPrompts.map((prompt: any, index: number) => (
          <Card key={index} className="p-4 space-y-3">
            <Select
              value={prompt.question || ""}
              onValueChange={(value) => handlePromptSelect(index, value)}
            >
              <SelectTrigger className="rounded-xl">
                <SelectValue placeholder="Choose a prompt..." />
              </SelectTrigger>
              <SelectContent>
                {prompts
                  .filter(p => !selectedPrompts.some((sp: any, i: number) => i !== index && sp.question === p))
                  .map((promptText) => (
                    <SelectItem key={promptText} value={promptText}>
                      {promptText}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>

            {prompt.question && (
              <Textarea
                value={prompt.answer || ""}
                onChange={(e) => handleAnswerChange(index, e.target.value)}
                placeholder="Your answer..."
                className="rounded-xl min-h-20"
                maxLength={150}
              />
            )}

            {prompt.answer && (
              <div className="text-right text-xs text-gray-500">
                {prompt.answer.length}/150
              </div>
            )}
          </Card>
        ))}
      </div>

      <div className="bg-purple-50 p-4 rounded-xl">
        <p className="text-sm text-purple-800">
          💭 <strong>Be authentic:</strong> Your answers should reflect your personality 
          and what makes you unique.
        </p>
      </div>

      <Button 
        onClick={handleNext}
        disabled={!canContinue}
        className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-full py-3 disabled:bg-gray-300"
      >
        Continue {canContinue ? "✓" : `(${2 - completedPrompts} more needed)`}
      </Button>
    </div>
  )
}