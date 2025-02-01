"use client"

import type React from "react"
import { useState } from "react"
import { Trash2, Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface SkillsEditProps {
  onSave: (skills: string[]) => void
}

const initialSkills = ["Dance", "Playing golf", "Photography"]

export default function SkillsEdit({ onSave }: SkillsEditProps) {
  const [skills, setSkills] = useState<string[]>(initialSkills)

  const handleSkillChange = (index: number, value: string) => {
    const updatedSkills = [...skills]
    updatedSkills[index] = value
    setSkills(updatedSkills)
  }

  const addSkill = () => {
    setSkills([...skills, ""])
  }

  const removeSkill = (index: number) => {
    const updatedSkills = skills.filter((_, i) => i !== index)
    setSkills(updatedSkills)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave(skills.filter((skill) => skill.trim() !== ""))
  }

  return (
    <div className="space-y-6 p-6 bg-white w-full">
      <h2 className="text-2xl font-semibold text-purple-900">Edit Skills</h2>
      <p className="text-gray-600">
        Update your skills or add new ones. Choose from our pre-written examples or write your own.
      </p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardContent className="p-4 space-y-4">
            {skills.map((skill, index) => (
              <div key={index} className="flex items-center gap-4">
                <Input
                  placeholder="e.g. Dance, Playing golf"
                  value={skill}
                  onChange={(e) => handleSkillChange(index, e.target.value)}
                />
                <Button type="button" variant="ghost" size="icon" onClick={() => removeSkill(index)}>
                  <Trash2 className="h-5 w-5 text-red-500" />
                </Button>
              </div>
            ))}
            <Button type="button" variant="outline" onClick={addSkill} className="w-full">
              <Plus className="h-4 w-4 mr-2" /> Add one more
            </Button>
          </CardContent>
        </Card>
        <div className="flex items-center justify-between">
          <p className="text-gray-500">Skills: {skills.length}</p>
          <Button type="submit" variant="default">
            Save Changes
          </Button>
        </div>
      </form>
    </div>
  )
}

