import type { Feedback } from '@/types/types'
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from '@/components/ui/card'
import { Star } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface FeedbackDetailsProps {
  feedback: Feedback
  onStatusChange: (newStatus: Feedback['status']) => void
}

export default function FeedbackDetails({
  feedback,
  onStatusChange,
}: FeedbackDetailsProps) {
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
                className={`h-5 w-5 ${index < feedback.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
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
        <div className='space-y-4'>
          <div>
            <h3 className='mb-1 font-semibold'>Feedback:</h3>
            <p className='text-sm text-gray-700'>{feedback.content}</p>
          </div>
          <div>
            <h3 className='mb-1 font-semibold'>Source:</h3>
            <p className='text-sm text-gray-700'>{feedback.source}</p>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <div className='w-full'>
          <h3 className='mb-1 font-semibold'>Update Status:</h3>
          <Select value={feedback.status} onValueChange={onStatusChange}>
            <SelectTrigger>
              <SelectValue placeholder='Select status' />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value='new'>New</SelectItem>
              <SelectItem value='viewed'>Viewed</SelectItem>
              <SelectItem value='in_progress'>In Progress</SelectItem>
              <SelectItem value='solved'>Solved</SelectItem>
              <SelectItem value='rejected'>Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardFooter>
    </Card>
  )
}
