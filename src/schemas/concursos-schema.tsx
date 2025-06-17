import { z } from 'zod'

export const concursosSchema = z
  .object({
    empresa: z.string().min(1, 'A empresa é obrigatória'), // Input Select
    titulo: z.string().min(1, 'O título é obrigatório'), // Input
    conteudo: z.string().min(1, 'O conteúdo é obrigatório'), // Markdown text editor
    // img: z.union([
    //   z.string(),  // For string (URL, for example)
    //   z.instanceof(File).optional(),  // For File input
    // ]),
    type: z.enum(['Público', 'Privado']),
    valorGarantiaBancaria: z.string().optional(), // Input Number
    moedaGarantia: z.string().optional(),
    concorrentesElegiveis: z.string().optional(), // Textarea
    tipoProduto: z.string().min(1, 'O Objecto do Concurso é obrigatório'), // Input
    isLimited: z.boolean().default(false).optional(), // Checkbox or Switch
    categoria: z.string().min(1, 'A categoria é obrigatória'), // Dropdown
    dataPublicacao: z.string(), // stringPicker
    dataTermino: z.string(), // DatePicker
    valorCaderno: z.string(), // Input Number
    referencia: z.string().min(1, 'A referência é obrigatória'), // Input
    lote: z.string(), // Input
    novo: z.boolean().optional(),
    estado: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    // Validate dataTermino > dataPublicacao
    if (
      data.dataTermino &&
      data.dataPublicacao &&
      new Date(data.dataTermino) <= new Date(data.dataPublicacao)
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['dataTermino'],
        message: 'A data de término deve ser maior que a data de publicação',
      })
    }
  })

export type FormDataConcurso = z.infer<typeof concursosSchema>

export const concursosEditSchema = z
  .object({
    concurso_id: z.string(),
    empresa: z.string().min(1, 'A empresa é obrigatória'), // Input Select
    titulo: z.string().min(1, 'O título é obrigatório'), // Input
    conteudo: z.string().min(1, 'O conteúdo é obrigatório'), // Markdown text editor
    type: z.enum(['Público', 'Privado']),
    valorGarantiaBancaria: z.string().optional(), // Input Number
    moedaGarantia: z.string().optional(),
    concorrentesElegiveis: z.string().optional(), // Textarea
    tipoProduto: z.string().min(1, 'O Objecto do Concurso é obrigatório'), // Input
    isLimited: z.boolean().default(false).optional(), // Checkbox or Switch
    categoria: z.string().min(1, 'A categoria é obrigatória'), // Dropdown
    dataPublicacao: z.union([z.date(), z.string()]), // DatePicker
    dataTermino: z.union([z.date(), z.string()]), // DatePicker
    valorCaderno: z.string(), // Input Number
    referencia: z.string().min(1, 'A referência é obrigatória'), // Input
    lote: z.string(), // Input
    novo: z.boolean().optional(),
    estado: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    // Validate dataTermino > dataPublicacao
    if (
      data.dataTermino &&
      data.dataPublicacao &&
      data.dataTermino <= data.dataPublicacao
    ) {
      ctx.addIssue({
        code: 'custom',
        path: ['dataTermino'],
        message: 'A data de término deve ser maior que a data de publicação',
      })
    }
  })

// Export the inferred TypeScript type
export type FormDataEditConcurso = z.infer<typeof concursosEditSchema>
