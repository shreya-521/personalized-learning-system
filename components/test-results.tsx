"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import { CheckCircle2, XCircle } from "lucide-react"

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

interface TestResultsProps {
  subject: Subject
  selectedAnswers: Record<number, number>
  score: number
  onRetake: () => void
  onChangeSubject: () => void
}

export function TestResults({ subject, selectedAnswers, score, onRetake, onChangeSubject }: TestResultsProps) {
  const totalQuestions = subject.questions.length
  const scorePercentage = (score / totalQuestions) * 100

  const getGradeLabel = (percentage: number) => {
    if (percentage >= 90) return "Excellent"
    if (percentage >= 80) return "Very Good"
    if (percentage >= 70) return "Good"
    if (percentage >= 60) return "Satisfactory"
    if (percentage >= 50) return "Pass"
    return "Needs Improvement"
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Test Results</h2>
        <p className="text-muted-foreground">
          You scored {score} out of {totalQuestions} questions correctly
        </p>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="font-medium">{scorePercentage.toFixed(0)}%</span>
          <span className="font-medium">{getGradeLabel(scorePercentage)}</span>
        </div>
        <Progress value={scorePercentage} className="h-3" />
      </div>

      <div className="flex gap-4 justify-center">
        <Button onClick={onRetake}>Retake Test</Button>
        <Button variant="outline" onClick={onChangeSubject}>
          Change Subject
        </Button>
      </div>

      <Separator />

      <div className="space-y-6">
        <h3 className="text-xl font-semibold">Review Questions</h3>

        {subject.questions.map((question, index) => {
          const userAnswer = selectedAnswers[question.id]
          const isCorrect = userAnswer === question.correctAnswer

          return (
            <Card
              key={question.id}
              className={`p-4 border-l-4 ${isCorrect ? "border-l-green-500" : "border-l-red-500"}`}
            >
              <div className="space-y-4">
                <div className="flex items-start gap-2">
                  {isCorrect ? (
                    <CheckCircle2 className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                  )}
                  <div>
                    <h4 className="font-medium">
                      {index + 1}. {question.question}
                    </h4>
                    <div className="mt-2 space-y-1">
                      {question.options.map((option, optIndex) => (
                        <div
                          key={optIndex}
                          className={`p-2 rounded ${
                            optIndex === question.correctAnswer
                              ? "bg-green-100 dark:bg-green-900/20"
                              : optIndex === userAnswer
                                ? "bg-red-100 dark:bg-red-900/20"
                                : ""
                          }`}
                        >
                          {option}
                          {optIndex === question.correctAnswer && (
                            <span className="ml-2 text-green-600 dark:text-green-400 text-sm">(Correct Answer)</span>
                          )}
                          {optIndex === userAnswer && optIndex !== question.correctAnswer && (
                            <span className="ml-2 text-red-600 dark:text-red-400 text-sm">(Your Answer)</span>
                          )}
                        </div>
                      ))}
                    </div>
                    {!isCorrect && (
                      <div className="mt-3 text-sm bg-muted/50 p-2 rounded">
                        <span className="font-medium">Explanation:</span> {question.explanation}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
