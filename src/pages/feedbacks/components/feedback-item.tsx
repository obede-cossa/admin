import type { Feedback } from "@/types/types"
import { Button } from "@/components/custom/button"
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card"
import { Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface FeedbackItemProps {
  feedback: Feedback
  onSelect: () => void
  onDelete: (id: number) => void
//   onStatusChange: (id: number, newStatus: Feedback["status"]) => void
}

export default function FeedbackItem({ feedback, onSelect, onDelete }: FeedbackItemProps) {
  const displayEmail = feedback.email || "Anonymous User"

  const statusColors = {
    new: "bg-blue-100 text-blue-800",
    viewed: "bg-yellow-100 text-yellow-800",
    in_progress: "bg-purple-100 text-purple-800",
    solved: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span className="truncate" title={displayEmail}>
            {displayEmail}
          </span>
          <span className="flex items-center flex-shrink-0 ml-2">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`w-4 h-4 ${index < feedback.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"}`}
              />
            ))}
          </span>
        </CardTitle>
        <CardDescription className="flex items-center justify-between">
          <span>Submitted on {feedback.date}</span>
          <Badge className={statusColors[feedback.status]}>{feedback.status.replace("_", " ")}</Badge>
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-500">{feedback.content.substring(0, 100)}...</p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <span className="text-sm text-gray-500">Source: {feedback.source}</span>
        <div className="space-x-2">
          <Button variant="outline" onClick={onSelect}>
            View
          </Button>
          <Button variant="destructive" onClick={() => onDelete(feedback.id)}>
            Delete
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}

