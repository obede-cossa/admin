import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { useId } from 'react'

export default function Switch1({
  label,
  onCheckedChange,
  checked,
}: {
  label: string
  onCheckedChange: (value: boolean) => void
  checked: boolean
}) {
  const id = useId()
  return (
    <div className='inline-flex items-center gap-2'>
      <Switch
        id={id}
        checked={checked}
        onCheckedChange={onCheckedChange}
        className='h-3 w-9 border-none outline-offset-[6px] [&_span]:border [&_span]:border-input'
      />
      <Label htmlFor={id} className='sr-only'>
        {label}
      </Label>
    </div>
  )
}
