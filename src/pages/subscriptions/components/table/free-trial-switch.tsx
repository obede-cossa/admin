import Switch1 from '@/components/custom/switch'
import { AlterValueDialogContext, schema } from '../alter-canfreetrial-dialog'
import React from 'react'
import { z } from 'zod'
import { toast } from '@/components/ui/use-toast'

function FreeTrialSwitch({ checked }: { checked: boolean }) {
    const { setDialogState } = React.useContext(AlterValueDialogContext)
    const [isChecked, setIsChecked] = React.useState(checked)

    
    function changeHandler() {
        setDialogState({ open: true, submitFunction: submit })
    }
    
    async function submit(data: z.infer<typeof schema>) {  
        console.log(data, "Valeu puto")
        toast({
            title: "Alteração realizada com sucesso",
            description: "A alteração foi realizada com sucesso",
            duration: 5000,
        })
        setIsChecked(prev => !prev)
    }
    
  return (
    <>
      <Switch1
        checked={isChecked}
        label='Free Trial?'
        onCheckedChange={changeHandler}
      />
    </>
  )
}

export default FreeTrialSwitch
