'use client'

import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/custom/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { z } from 'zod'
import { Access } from '@/types/types'

interface PlanFormProps {
  onSubmit: (data: FormValues) => void
  values: {
    end_date: string
    plan: Access
  }
}

export const formSchema = z.object({
  plan: z.enum(['free', 'freeTrial', 'month', 'semester', 'year', 'admin']),
  endDate: z.string().refine((date) => new Date(date) > new Date(), {
    message: 'End date must be in the future',
  }),
  motivo: z
    .string()
    .max(200, 'Motivo must not exceed 200 characters')
    .min(3, 'Motivo must have at least 3 characters'),
})

export type FormValues = z.infer<typeof formSchema>

export function PlanForm({ onSubmit, values }: PlanFormProps) {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      plan: values.plan,
      endDate: values.end_date || '',
      motivo: '',
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
      <div className='space-y-2'>
        <Label>Plan</Label>
        <Controller
          name='plan'
          control={control}
          render={({ field }) => (
            <RadioGroup
              onValueChange={field.onChange}
              defaultValue={field.value}
              className='flex flex-col space-y-1'
            >
              {['free', 'freeTrial', 'month', 'semester', 'year', 'admin'].map(
                (option) => (
                  <div key={option} className='flex items-center space-x-2'>
                    <RadioGroupItem value={option} id={option} />
                    <Label htmlFor={option}>{option}</Label>
                  </div>
                )
              )}
            </RadioGroup>
          )}
        />
        {errors.plan && (
          <p className='text-sm text-red-500'>{errors.plan.message}</p>
        )}
      </div>

      <div className='space-y-2'>
        <Label htmlFor='endDate'>End Date</Label>
        <Controller
          name='endDate'
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              id='endDate'
              type='date'
              min={new Date().toISOString().split('T')[0]}
            />
          )}
        />
        {errors.endDate && (
          <p className='text-sm text-red-500'>{errors.endDate.message}</p>
        )}
      </div>

      <div className='space-y-2'>
        <Label htmlFor='motivo'>Motivo</Label>
        <Controller
          name='motivo'
          control={control}
          render={({ field }) => (
            <>
              <Textarea
                {...field}
                id='motivo'
                rows={3}
                placeholder='Enter your motivo (max 200 characters)'
              />
              <div className='text-xs text-gray-500'>
                {field.value.length}/200 characters
              </div>
            </>
          )}
        />
        {errors.motivo && (
          <p className='text-sm text-red-500'>{errors.motivo.message}</p>
        )}
      </div>

      <Button type='submit' className='w-full'>
        Submit
      </Button>
    </form>
  )
}
