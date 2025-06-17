'use client'

import { useEffect, useState } from 'react'
import type { Feedback } from '@/types/types'
import FeedbackItem from './feedback-item'
import FeedbackDetails from './feedback-details'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import getFeedbacks from '@/services/feedbacks/get-feedbacks'
import { toast } from '@/components/ui/use-toast'
import { AxiosError } from 'axios'
import { editFeedbackStatus } from '@/services/feedbacks/edit-feedbacks'
import { deleteFeedback } from '@/services/feedbacks/delete-feedbacks'
import Loader from '@/components/loader'

// const initialFeedbacks: Feedback[] = [
//   {
//     id: 1,
//     email: "john@example.com",
//     rating: 4,
//     content: "Great service, but could improve the UI",
//     source: "Search Engine",
//     date: "2023-05-01",
//     status: "new",
//   },
//   {
//     id: 2,
//     email: null,
//     rating: 2,
//     content: "Experienced issues during checkout",
//     source: "Social Media",
//     date: "2023-05-03",
//     status: "viewed",
//   },
//   {
//     id: 3,
//     email: "sarah@example.com",
//     rating: 5,
//     content: "Excellent product, very satisfied",
//     source: "Friend Recommendation",
//     date: "2023-05-05",
//     status: "solved",
//   },
//   {
//     id: 4,
//     email: "anonymous@example.com",
//     rating: 3,
//     content: "Average experience, nothing special",
//     source: "Online Ad",
//     date: "2023-05-02",
//     status: "in_progress",
//   },
//   {
//     id: 5,
//     email: "mike@example.com",
//     rating: 1,
//     content: "Very disappointed with the service",
//     source: "Direct Traffic",
//     date: "2023-05-06",
//     status: "rejected",
//   },
// ]

export default function FeedbackList() {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([])
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(
    null
  )
  const [activeTab, setActiveTab] = useState('all')
  const [ratingFilter, setRatingFilter] = useState<string>('all')
  const [search, setSearch] = useState<string>('')
  const [loading, setLoading] = useState(false)

  const handleDelete = async (id: number) => {
    const cache = selectedFeedback!
    try {
      setFeedbacks(feedbacks.filter((f) => f.id !== id))
      if (selectedFeedback?.id === id) setSelectedFeedback(null)

      await deleteFeedback({ id })

      toast({
        title: 'Sucesso',
        description: 'Feedback removido com sucesso',
      })
    } catch (error) {
      setFeedbacks((prev) => [...prev, cache])
      toast({
        title: 'Erro',
        description: 'Ocorreu um erro ao apagar feedback',
        variant: 'destructive',
      })
    }
  }

  const handleStatusChange = async (
    id: number,
    newStatus: Feedback['status'],
    prevStatus: Feedback['status']
  ) => {
    try {
      setFeedbacks(
        feedbacks.map((f) => (f.id === id ? { ...f, status: newStatus } : f))
      )
      if (selectedFeedback?.id === id) {
        setSelectedFeedback({ ...selectedFeedback, status: newStatus })
      }
      await editFeedbackStatus({ status: newStatus, id })
      toast({
        title: 'Alterado com sucesso',
        description: 'Status alterado com sucesso!',
      })
    } catch (error) {
      setFeedbacks(
        feedbacks.map((f) => (f.id === id ? { ...f, status: prevStatus } : f))
      )
      if (selectedFeedback?.id === id) {
        setSelectedFeedback({ ...selectedFeedback, status: prevStatus })
      }

      toast({
        title: 'Erro',
        description: 'Ocorreu um erro ao alterar o estado',
        variant: 'destructive',
      })
    }
  }

  useEffect(() => {
    async function get() {
      try {
        setLoading(true)
        const data = await getFeedbacks()
        setFeedbacks(data)
      } catch (error: unknown) {
        if (error instanceof AxiosError)
          toast({
            title: 'Erro',
            description: error.response?.data.message,
            variant: 'destructive',
            duration: 20000,
          })
      } finally {
        setLoading(false)
      }
    }
    get()
  }, [])

  const filteredFeedbacks = feedbacks
    .filter((f) => activeTab === 'all' || f.status === activeTab)
    .filter(
      (f) =>
        ratingFilter === 'all' || f.rating === Number.parseInt(ratingFilter)
    )
    .filter(
      (f) =>
        f.content.toLowerCase().includes(search.toLowerCase()) ||
        f.source.toLowerCase().includes(search.toLowerCase()) ||
        (f.email && f.email.toLowerCase().includes(search.toLowerCase()))
    )

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className='space-y-4'>
      <TabsList>
        <TabsTrigger value='all'>All</TabsTrigger>
        <TabsTrigger value='new'>New</TabsTrigger>
        <TabsTrigger value='viewed'>Viewed</TabsTrigger>
        <TabsTrigger value='in_progress'>In Progress</TabsTrigger>
        <TabsTrigger value='solved'>Solved</TabsTrigger>
        <TabsTrigger value='rejected'>Rejected</TabsTrigger>
      </TabsList>

      <div className='mb-4 flex gap-4'>
        <Input
          placeholder='Search feedbacks...'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className='flex-grow'
        />
        <Select value={ratingFilter} onValueChange={setRatingFilter}>
          <SelectTrigger className='w-[180px]'>
            <SelectValue placeholder='Filter by rating' />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='all'>All Ratings</SelectItem>
            <SelectItem value='1'>1 Star</SelectItem>
            <SelectItem value='2'>2 Stars</SelectItem>
            <SelectItem value='3'>3 Stars</SelectItem>
            <SelectItem value='4'>4 Stars</SelectItem>
            <SelectItem value='5'>5 Stars</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
        <ScrollArea className='h-96 w-full'>
          <div className='space-y-4'>
            {loading && <Loader />}

            {!loading &&
              filteredFeedbacks.map((feedback) => (
                <FeedbackItem
                  key={feedback.id}
                  feedback={feedback}
                  onSelect={() => setSelectedFeedback(feedback)}
                  onDelete={handleDelete}
                  //   onStatusChange={handleStatusChange}
                />
              ))}
          </div>
        </ScrollArea>
        <div>
          {selectedFeedback ? (
            <FeedbackDetails
              feedback={selectedFeedback}
              onStatusChange={(newStatus) =>
                handleStatusChange(
                  selectedFeedback.id,
                  newStatus,
                  selectedFeedback.status
                )
              }
            />
          ) : (
            <div className='mt-8 text-center text-gray-500'>
              Select a feedback to view details
            </div>
          )}
        </div>
      </div>
    </Tabs>
  )
}
