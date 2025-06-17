import { Button } from '@/components/custom/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Textarea } from '@/components/ui/textarea'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2 } from 'lucide-react'
import React, { createContext, Dispatch, SetStateAction } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

export const schema = z.object({
  motivo: z.string({ message: 'Por favor, insira um motivo para a alteração' }),
})

export const AlterValueDialogContext = createContext<{
  dialogState: {
    open: boolean
    submitFunction: (data: z.infer<typeof schema>) => void
  }
  setDialogState: Dispatch<
    SetStateAction<{
      open: boolean
      submitFunction: (data: z.infer<typeof schema>) => void
    }>
  >
}>({
  dialogState: {
    open: false,
    submitFunction: (data: z.infer<typeof schema>) => console.log(data),
  },
  setDialogState: () => {},
})

interface AlterValueDialogProviderProps {
  children: React.ReactNode
}

export const AlterValueDialogProvider: React.FC<
  AlterValueDialogProviderProps
> = ({ children }) => {
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
  })
  const [dialogState, setDialogState] = React.useState({
    open: false,
    submitFunction: (data: z.infer<typeof schema>) =>
      console.warn(data, 'Please provide a submit function'),
  })

  function onSubmit(data: z.infer<typeof schema>) {
    dialogState.submitFunction(data)
    setDialogState((prev) => ({ ...prev, open: false }))
  }

  return (
    <AlterValueDialogContext.Provider value={{ dialogState, setDialogState }}>
      <Dialog
        open={dialogState.open}
        onOpenChange={(isOpen) =>
          setDialogState({ ...dialogState, open: isOpen })
        }
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Alteracão de valor</DialogTitle>
            <DialogDescription>
              Toda alteração deve ser justificada. Escreva abaixo o motivo da
              alteração
            </DialogDescription>
          </DialogHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <FormField
                control={form.control}
                name='motivo'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Motivo:</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder='Descreva o motivo da alteração'
                        className='resize-none'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button className='mt-2' type='submit'>
                {form.formState.isSubmitting ? (
                  <Loader2 className='animate-spin' />
                ) : (
                  'Salvar'
                )}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {children}
    </AlterValueDialogContext.Provider>
  )
}
