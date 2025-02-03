import { Dialog, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { DialogContent, DialogTrigger } from '@radix-ui/react-dialog'
import { Row } from '@tanstack/react-table';

interface Props<TData>{
    row: Row<TData>; 
}

function AlterPlanDialog<TData>({row}: Props<TData>) {
  return (
    <Dialog>
        <DialogTrigger>
            Alterar Plano
        </DialogTrigger>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Alterar o plano</DialogTitle>
            </DialogHeader>
            <div>
                Outro Plano, Data de término, motivo da alteracao
                {row.getValue('titulo')}
            </div>
        </DialogContent>
    </Dialog>
  )
}

export default AlterPlanDialog