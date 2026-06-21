"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { TestResults } from "@/components/test-results"
import { subjectsData } from "@/lib/test-data"
import { useSearchParams, useRouter } from "next/navigation"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"
import Link from "next/link"

type Question = {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

type Subject = {
  id: string
  name: string
  questions: Question[]
}

export default function TestPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const initialSubjectId = searchParams.get("subject")

  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({})
  const [testSubmitted, setTestSubmitted] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [userInfo, setUserInfo] = useState<any>(null)

  useEffect(() => {
    // Load user info
    const savedUserInfo = JSON.parse(localStorage.getItem("userInfo") || "null")
    setUserInfo(savedUserInfo)

    // Set initial subject if provided in URL
    if (initialSubjectId) {
      const subject = subjectsData.find((s) => s.id === initialSubjectId) || null
      if (subject) {
        handleSubjectSelect(initialSubjectId)
      }
    }
  }, [initialSubjectId])

  const handleSubjectSelect = (subjectId: string) => {
    const subject = subjectsData.find((s) => s.id === subjectId) || null
    setSelectedSubject(subject)
    setCurrentQuestionIndex(0)
    setSelectedAnswers({})
    setTestSubmitted(false)
    setShowResults(false)
  }

  const handleAnswerSelect = (questionId: number, answerIndex: number) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: answerIndex,
    }))
  }

  const handleNextQuestion = () => {
    if (selectedSubject && currentQuestionIndex < selectedSubject.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const handleSubmitTest = () => {
    setTestSubmitted(true)
    setShowResults(true)
  }

  const calculateScore = () => {
    if (!selectedSubject) return 0

    let correctCount = 0
    selectedSubject.questions.forEach((question) => {
      if (selectedAnswers[question.id] === question.correctAnswer) {
        correctCount++
      }
    })

    return correctCount
  }

  const getProgressPercentage = () => {
    if (!selectedSubject) return 0
    return (Object.keys(selectedAnswers).length / selectedSubject.questions.length) * 100
  }

  const allQuestionsAnswered = () => {
    if (!selectedSubject) return false
    return Object.keys(selectedAnswers).length === selectedSubject.questions.length
  }

  const currentQuestion = selectedSubject?.questions[currentQuestionIndex]

  if (!userInfo) {
    return (
      <div className="container max-w-4xl py-10">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>User information not found</AlertTitle>
          <AlertDescription>Please complete your user profile before taking a test.</AlertDescription>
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
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>Subject Assessment Test</CardTitle>
          <CardDescription>
            Select a subject and answer the multiple-choice questions to test your knowledge.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {!selectedSubject && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold">Select a Subject</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {subjectsData.map((subject) => (
                  <Button
                    key={subject.id}
                    variant="outline"
                    className="h-24 flex flex-col items-center justify-center text-lg"
                    onClick={() => handleSubjectSelect(subject.id)}
                  >
                    {subject.name}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {selectedSubject && !showResults && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">{selectedSubject.name} Test</h2>
                <Button variant="outline" onClick={() => setSelectedSubject(null)}>
                  Change Subject
                </Button>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>
                    Question {currentQuestionIndex + 1} of {selectedSubject.questions.length}
                  </span>
                  <span>{getProgressPercentage().toFixed(0)}% Complete</span>
                </div>
                <Progress value={getProgressPercentage()} className="h-2" />
              </div>

              {currentQuestion && (
                <div className="space-y-6">
                  <div className="p-4 border rounded-lg bg-muted/30">
                    <h3 className="text-lg font-medium mb-4">
                      {currentQuestionIndex + 1}. {currentQuestion.question}
                    </h3>
                    <RadioGroup
                      value={selectedAnswers[currentQuestion.id]?.toString()}
                      onValueChange={(value) => handleAnswerSelect(currentQuestion.id, Number.parseInt(value))}
                      className="space-y-3"
                    >
                      {currentQuestion.options.map((option, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                          <Label htmlFor={`option-${index}`} className="font-normal">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </div>

                  <div className="flex justify-between">
                    <Button variant="outline" onClick={handlePreviousQuestion} disabled={currentQuestionIndex === 0}>
                      Previous
                    </Button>
                    {currentQuestionIndex < selectedSubject.questions.length - 1 ? (
                      <Button onClick={handleNextQuestion} disabled={selectedAnswers[currentQuestion.id] === undefined}>
                        Next
                      </Button>
                    ) : (
                      <Button onClick={handleSubmitTest} disabled={!allQuestionsAnswered()}>
                        Submit Test
                      </Button>
                    )}
                  </div>
                </div>
              )}

              <div className="mt-6">
                <Tabs defaultValue="all">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="all">All Questions</TabsTrigger>
                    <TabsTrigger value="unanswered">Unanswered</TabsTrigger>
                  </TabsList>
                  <TabsContent value="all" className="mt-4">
                    <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                      {selectedSubject.questions.map((question, index) => (
                        <Button
                          key={question.id}
                          variant={selectedAnswers[question.id] !== undefined ? "default" : "outline"}
                          className={`h-10 w-10 p-0 ${currentQuestionIndex === index ? "ring-2 ring-primary" : ""}`}
                          onClick={() => setCurrentQuestionIndex(index)}
                        >
                          {index + 1}
                        </Button>
                      ))}
                    </div>
                  </TabsContent>
                  <TabsContent value="unanswered" className="mt-4">
                    <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
                      {selectedSubject.questions
                        .filter((question) => selectedAnswers[question.id] === undefined)
                        .map((question, index) => {
                          const originalIndex = selectedSubject.questions.findIndex((q) => q.id === question.id)
                          return (
                            <Button
                              key={question.id}
                              variant="outline"
                              className={`h-10 w-10 p-0 ${currentQuestionIndex === originalIndex ? "ring-2 ring-primary" : ""}`}
                              onClick={() => setCurrentQuestionIndex(originalIndex)}
                            >
                              {originalIndex + 1}
                            </Button>
                          )
                        })}
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          )}

          {showResults && selectedSubject && (
            <TestResults
              subject={selectedSubject}
              selectedAnswers={selectedAnswers}
              score={calculateScore()}
              onRetake={() => {
                setSelectedAnswers({})
                setCurrentQuestionIndex(0)
                setTestSubmitted(false)
                setShowResults(false)
              }}
              onChangeSubject={() => setSelectedSubject(null)}
            />
          )}
        </CardContent>
      </Card>
    </div>
  )
}
