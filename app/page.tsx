import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BookOpen, UserCircle, BookText, TestTube } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      <section className="flex flex-col items-center justify-center py-12 px-4 md:py-24">
        <div className="max-w-3xl w-full text-center space-y-6">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">Personalized Learning System</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Create your own personalized learning roadmap and track your progress across different subjects.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Button asChild size="lg" className="px-8">
              <Link href="/user-info">Get Started</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 bg-muted/50">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <UserCircle className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Create Your Profile</h3>
                <p className="text-muted-foreground">
                  Set up your personal information and learning preferences to get started.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <BookText className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Add Subjects</h3>
                <p className="text-muted-foreground">
                  Choose the subjects you want to learn and generate personalized roadmaps.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6 flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <TestTube className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Track Progress</h3>
                <p className="text-muted-foreground">
                  Update your learning progress and take tests to evaluate your knowledge.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-12 flex-grow flex items-center justify-center">
        <div className="container max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Start Learning?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Create your personalized learning plan and take control of your education journey.
          </p>
          <Button asChild size="lg">
            <Link href="/user-info">
              <BookOpen className="mr-2 h-5 w-5" />
              Get Started Now
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
