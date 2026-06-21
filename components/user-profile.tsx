import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Clock, Mail, Phone } from "lucide-react"

interface UserProfileProps {
  userInfo: {
    fullName: string
    age: string
    email: string
    phone: string
    learningTime: string
  } | null
}

export function UserProfile({ userInfo }: UserProfileProps) {
  if (!userInfo) {
    return <div>No user information available</div>
  }

  // Map learning time values to readable labels
  const learningTimeLabels: Record<string, string> = {
    morning: "Morning (6AM - 12PM)",
    afternoon: "Afternoon (12PM - 5PM)",
    evening: "Evening (5PM - 9PM)",
    night: "Night (9PM - 12AM)",
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .substring(0, 2)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src="/placeholder.svg?height=64&width=64" alt={userInfo.fullName} />
          <AvatarFallback>{getInitials(userInfo.fullName)}</AvatarFallback>
        </Avatar>
        <div>
          <h3 className="font-medium text-lg">{userInfo.fullName}</h3>
          <p className="text-muted-foreground">Age: {userInfo.age}</p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Mail className="h-4 w-4 text-muted-foreground" />
          <span>{userInfo.email}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="h-4 w-4 text-muted-foreground" />
          <span>{userInfo.phone}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span>Preferred Learning Time: {learningTimeLabels[userInfo.learningTime] || userInfo.learningTime}</span>
        </div>
      </div>
    </div>
  )
}
