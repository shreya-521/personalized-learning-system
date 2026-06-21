"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

type Roadmap = {
  week: number
  title: string
  description: string
}

export default function SubjectInfoPage() {
  const router = useRouter()
  const [subjectName, setSubjectName] = useState("")
  const [duration, setDuration] = useState("")
  const [roadmap, setRoadmap] = useState<Roadmap[]>([])
  const [showRoadmap, setShowRoadmap] = useState(false)

  const generateRoadmap = (weeks: number) => {
    const defaultRoadmap: Roadmap[] = [
      { week: 1, title: "Basics", description: "Introduction to fundamental concepts" },
      { week: 2, title: "Intermediate Concepts", description: "Building on the basics with more advanced topics" },
      { week: 3, title: "Practice Exercises", description: "Applying knowledge through practical exercises" },
      { week: 4, title: "Mini Project", description: "Creating a small project to demonstrate skills" },
    ]

    // Generate roadmap based on selected duration
    return defaultRoadmap.slice(0, weeks)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const weeks = Number.parseInt(duration)
    const generatedRoadmap = generateRoadmap(weeks)
    setRoadmap(generatedRoadmap)
    setShowRoadmap(true)

    // Save subject info to localStorage
    const subjects = JSON.parse(localStorage.getItem("subjects") || "[]")
    const newSubject = {
      id: Date.now(),
      name: subjectName,
      duration: weeks,
      roadmap: generatedRoadmap,
      progress: 0,
    }

    localStorage.setItem("subjects", JSON.stringify([...subjects, newSubject]))
  }

  const handleAddAnother = () => {
    setSubjectName("")
    setDuration("")
    setShowRoadmap(false)
  }

  const handleGoToDashboard = () => {
    router.push("/dashboard")
  }

  return (
    <div className="container max-w-2xl py-10">
      <Card>
        <CardHeader>
          <CardTitle>Subject Information</CardTitle>
          <CardDescription>Add a subject you want to learn and set your learning duration.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="subjectName">Subject Name</Label>
              <Input
                id="subjectName"
                placeholder="e.g., JavaScript, Photography, Spanish"
                required
                value={subjectName}
                onChange={(e) => setSubjectName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Duration (in weeks)</Label>
              <Select onValueChange={setDuration} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select duration" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 week</SelectItem>
                  <SelectItem value="2">2 weeks</SelectItem>
                  <SelectItem value="3">3 weeks</SelectItem>
                  <SelectItem value="4">4 weeks</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
          <CardFooter className="flex-col items-start gap-4">
            {!showRoadmap && (
              <Button type="submit" className="w-full">
                Generate Roadmap
              </Button>
            )}

            {showRoadmap && (
              <>
                <div className="w-full">
                  <h3 className="font-semibold text-lg mb-2">Your Learning Roadmap</h3>
                  <Separator className="my-2" />
                  <div className="space-y-4 mt-4">
                    {roadmap.map((item) => (
                      <div key={item.week} className="border rounded-lg p-4">
                        <h4 className="font-medium">
                          Week {item.week}: {item.title}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex w-full gap-2 mt-4">
                  <Button type="button" variant="outline" onClick={handleAddAnother} className="flex-1">
                    Add Another Subject
                  </Button>
                  <Button type="button" onClick={handleGoToDashboard} className="flex-1">
                    Go to Dashboard
                  </Button>
                </div>
              </>
            )}
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
