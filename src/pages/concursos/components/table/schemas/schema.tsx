import { z } from 'zod'

// We're keeping a simple non-relational schema here.
// IRL, you will have a schema for your data models.
export const concursoSchema = z.object({
    id: z.union([
        z.string(),
        z.number()
    ]),
    empresa: z.string().optional(), // Input Select
    titulo: z.string().optional(), // Input
    valorGarantiaBancaria: z.string().optional(), // Input Number
    moedaGarantia: z.string().optional(),
    categoria: z.string().optional(), // Dropdown
    dataPublicacao: z.date().optional(), // DatePicker
    dataTermino: z.date().optional(), // DatePicker
    valorCaderno: z.string().optional(), // Input Number
    referencia: z.string().optional(), // Input
    lote: z.string().optional(), // Input
    type: z.enum(["Público", "Privado"]).optional(),
    estado: z.enum(['P', 'C', 'A'])
})

export type ConcursoSchema = z.infer<typeof concursoSchema>
