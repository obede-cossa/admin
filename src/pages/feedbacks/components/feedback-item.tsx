import type { Feedback } from '@/types/types'
import { Button } from '@/components/custom/button'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from '@/components/ui/card'
import { Star } from 'lucide-react'
import { Badge } from '@/components/ui/badge'

interface FeedbackItemProps {
  feedback: Feedback
  onSelect: () => void
  onDelete: (id: number) => void
  //   onStatusChange: (id: number, newStatus: Feedback["status"]) => void
}

export default function FeedbackItem({
  feedback,
  onSelect,
  onDelete,
}: FeedbackItemProps) {
  const displayEmail = feedback.email || 'Anonymous User'

  const statusColors = {
    new: 'bg-blue-100 text-blue-800',
    viewed: 'bg-yellow-100 text-yellow-800',
    in_progress: 'bg-purple-100 text-purple-800',
    solved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className='flex items-center justify-between'>
          <span className='truncate' title={displayEmail}>
            {displayEmail}
          </span>
          <span className='ml-2 flex flex-shrink-0 items-center'>
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={`h-4 w-4 ${index < feedback.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
              />
            ))}
          </span>
        </CardTitle>
        <div className='flex items-center justify-between text-zinc-500'>
          <span>Submitted on {feedback.date}</span>
          <Badge className={statusColors[feedback.status]}>
            {feedback.status.replace('_', ' ')}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <p className='text-sm text-gray-500'>
          {feedback.content.substring(0, 100)}...
        </p>
      </CardContent>
      <CardFooter className='flex justify-between'>
        <span className='text-sm text-gray-500'>Source: {feedback.source}</span>
        <div className='space-x-2'>
          <Button variant='outline' onClick={onSelect}>
            View
          </Button>
          <Button variant='destructive' onClick={() => onDelete(feedback.id)}>
            Delete
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}
