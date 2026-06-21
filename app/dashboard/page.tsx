"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { SubjectPieChart } from "@/components/subject-pie-chart"
import { AlertCircle, Plus, BookText, TestTube } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import Link from "next/link"
import { UserProfile } from "@/components/user-profile"

type Roadmap = {
  week: number
  title: string
  description: string
}

type Subject = {
  id: number
  name: string
  duration: number
  roadmap: Roadmap[]
  progress: number
}

export default function DashboardPage() {
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [loading, setLoading] = useState(true)
  const [userInfo, setUserInfo] = useState<any>(null)

  useEffect(() => {
    // Load subjects from localStorage
    const savedSubjects = JSON.parse(localStorage.getItem("subjects") || "[]")
    setSubjects(savedSubjects)

    // Load user info
    const savedUserInfo = JSON.parse(localStorage.getItem("userInfo") || "null")
    setUserInfo(savedUserInfo)

    setLoading(false)
  }, [])

  const updateProgress = (id: number, progress: number) => {
    const updatedSubjects = subjects.map((subject) => (subject.id === id ? { ...subject, progress } : subject))
    setSubjects(updatedSubjects)
    localStorage.setItem("subjects", JSON.stringify(updatedSubjects))
  }

  if (loading) {
    return (
      <div className="container py-10 flex justify-center items-center min-h-[calc(100vh-4rem)]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-lg">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (!userInfo) {
    return (
      <div className="container max-w-4xl py-10">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>User information not found</AlertTitle>
          <AlertDescription>Please complete your user profile before accessing the dashboard.</AlertDescription>
        </Alert>
        <div className="mt-4">
          <Button asChild>
            <Link href="/user-info">Complete Profile</Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">Your Learning Dashboard</h1>

      <div className="grid gap-6 md:grid-cols-3 mb-8">
        <Card className="md:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle>Welcome, {userInfo?.fullName || "Learner"}!</CardTitle>
            <CardDescription>Track your progress and continue your learning journey</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <Button asChild>
                <Link href="/subject-info">
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Subject
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/test">
                  <TestTube className="mr-2 h-4 w-4" />
                  Take a Test
                </Link>
              </Button>
            </div>

            {subjects.length === 0 ? (
              <div className="bg-muted/50 rounded-lg p-6 text-center">
                <BookText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No subjects yet</h3>
                <p className="text-muted-foreground mb-4">
                  Get started by adding your first subject to track your learning progress.
                </p>
                <Button asChild>
                  <Link href="/subject-info">Add Your First Subject</Link>
                </Button>
              </div>
            ) : (
              <div className="mt-4">
                <h3 className="text-lg font-medium mb-2">Overall Progress</h3>
                <div className="h-64 md:h-72">
                  <SubjectPieChart subjects={subjects} />
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Your Profile</CardTitle>
            <CardDescription>Personal information and preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <UserProfile userInfo={userInfo} />
          </CardContent>
          <CardFooter>
            <Button variant="outline" asChild className="w-full">
              <Link href="/profile">View Full Profile</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>

      {subjects.length > 0 && (
        <>
          <h2 className="text-2xl font-semibold mt-8 mb-4">Your Subjects</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {subjects.map((subject) => (
              <Card key={subject.id} className="md:col-span-1 lg:col-span-1">
                <CardHeader>
                  <CardTitle>{subject.name}</CardTitle>
                  <CardDescription>
                    {subject.duration} week{subject.duration > 1 ? "s" : ""} duration
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Progress</span>
                      <span className="text-sm text-muted-foreground">{subject.progress}%</span>
                    </div>
                    <Progress value={subject.progress} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor={`progress-${subject.id}`}>Update Progress</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id={`progress-${subject.id}`}
                        type="number"
                        min="0"
                        max="100"
                        value={subject.progress}
                        onChange={(e) => updateProgress(subject.id, Number.parseInt(e.target.value) || 0)}
                      />
                      <Button
                        variant="outline"
                        onClick={() => updateProgress(subject.id, Math.min(subject.progress + 10, 100))}
                      >
                        +10%
                      </Button>
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <h4 className="font-medium">Roadmap</h4>
                    <div className="space-y-2">
                      {subject.roadmap.map((item) => (
                        <div key={item.week} className="text-sm">
                          <span className="font-medium">Week {item.week}:</span> {item.title}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" asChild className="w-full">
                    <Link href={`/test?subject=${subject.id}`}>Take a Test</Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
