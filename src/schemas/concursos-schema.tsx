import { z } from "zod";

export const concursosSchema = z
  .object({
    empresa: z.string().min(1, "A empresa é obrigatória"), // Input Select
    titulo: z.string().min(1, "O título é obrigatório"), // Input
    conteudo: z.string().min(1, "O conteúdo é obrigatório"), // Markdown text editor
    img: z.union([
      z.string().url("Deve ser um link válido"), // Write link
      z.instanceof(File).optional(), // File Selector
    ]).optional(), // File Selector or link
    hasGarantiaBancaria: z.boolean(), // Checkbox/Switch
    tipoConcurso: z.enum(["Públicos", "Privados"]),
    valorGarantiaBancaria: z.number().optional(), // Input Number
    concorrentesElegiveis: z.string().optional(), // Textarea
    tipoProduto: z.string().min(1, "O tipo de produto é obrigatório"), // Input
    isLimited: z.boolean(), // Checkbox or Switch
    categoria: z.string().min(1, "A categoria é obrigatória"), // Dropdown
    dataPublicacao: z.date(), // DatePicker
    dataTermino: z.date(), // DatePicker
    valorCaderno: z.number().optional(), // Input Number
    referencia: z.string().min(1, "A referência é obrigatória"), // Input
    lote: z.string().optional(), // Input
  })
  .superRefine((data, ctx) => {
    // Validate valorGarantiaBancaria when hasGarantiaBancaria is true
    if (data.hasGarantiaBancaria && data.valorGarantiaBancaria == null) {
      ctx.addIssue({
        code: "custom",
        path: ["valorGarantiaBancaria"],
        message: "O valor da garantia bancária é obrigatório quando há garantia bancária",
      });
    }

    // Validate dataTermino > dataPublicacao
    if (data.dataTermino <= data.dataPublicacao) {
      ctx.addIssue({
        code: "custom",
        path: ["dataTermino"],
        message: "A data de término deve ser maior que a data de publicação",
      });
    }
  });

// Export the inferred TypeScript type
export type FormData = z.infer<typeof concursosSchema>;
